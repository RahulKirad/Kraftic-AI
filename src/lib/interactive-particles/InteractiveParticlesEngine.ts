import gsap from "gsap";
import * as THREE from "three";
import { InteractiveControls } from "@/lib/interactive-particles/InteractiveControls";
import { particleFragmentShader, particleVertexShader } from "@/lib/interactive-particles/shaders";
import { TouchTexture } from "@/lib/interactive-particles/TouchTexture";

type BitmapSource = HTMLImageElement | HTMLCanvasElement;

type EngineOptions = {
  imageSrc?: string;
  /** Drawn bitmap used instead of `imageSrc`, for text and generated marks. */
  sourceImage?: BitmapSource;
  threshold?: number;
  /** Drop empty margins so the subject fills the particle field. */
  cropSubject?: boolean;
  /** Longest side of the sampled texture, in pixels. */
  sampleMax?: number;
  pointSize?: number;
  /** Peak positional jitter, in sample pixels. */
  scatter?: number;
  /** Wander a touch point on its own. Pointer interaction still scatters the field. */
  idleTouch?: boolean;
  /** Keep only the bright strokes, so the portrait stays an open outline of dots. */
  hollow?: boolean;
  /** Keep one particle per block of this many sample pixels, so a stroke reads as dots. */
  dotSpacing?: number;
  /** Center the shape vertically when the viewport is narrower than this width. */
  centerBelowPx?: number;
};

const MAX_SAMPLE_PX = 560;

function isBrightPixel(data: Float32Array, index: number, lumThreshold: number, luminanceOnly = false) {
  const r = data[index * 4] ?? 0;
  const g = data[index * 4 + 1] ?? 0;
  const b = data[index * 4 + 2] ?? 0;
  const a = data[index * 4 + 3] ?? 0;
  if (a <= 16) return false;
  const lum = r * 0.21 + g * 0.71 + b * 0.07;
  if (luminanceOnly) return lum > lumThreshold;
  const max = Math.max(r, g, b);
  return lum > lumThreshold || max > lumThreshold + 8;
}

export class InteractiveParticlesEngine {
  private container: HTMLElement | null = null;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(50, 1, 1, 10000);
  private readonly renderer: THREE.WebGLRenderer;
  private readonly clock = new THREE.Clock(true);
  private readonly particlesRoot = new THREE.Object3D();
  private readonly options: EngineOptions;
  private controls: InteractiveControls | null = null;
  private touch: TouchTexture | null = null;
  private mesh: THREE.Mesh | null = null;
  private hitArea: THREE.Mesh | null = null;
  private texture: THREE.Texture | null = null;
  private width = 0;
  private height = 0;
  private fovHeight = 0;
  private raf = 0;
  private running = false;
  private frame = 0;

  constructor(options: EngineOptions) {
    this.options = options;
    this.camera.position.z = 300;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.debug.checkShaderErrors = import.meta.env.DEV;
    this.scene.add(this.particlesRoot);
  }

  mount(container: HTMLElement, interactionTarget?: HTMLElement) {
    this.container = container;
    container.appendChild(this.renderer.domElement);
    const interactEl = interactionTarget ?? container;
    this.controls = new InteractiveControls(this.camera, interactEl);
    this.controls.onMove = ({ intersectionData }) => {
      if (!intersectionData?.uv || !this.touch) return;
      this.touch.addTouch(intersectionData.uv);
    };
    this.resize();
    if (this.options.sourceImage) this.adoptImage(this.options.sourceImage);
    else if (this.options.imageSrc) this.loadTexture(this.options.imageSrc);
    window.addEventListener("resize", this.onResize);
  }

  unmount() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this.onResize);
    this.controls?.disable();
    this.disposePoints();
    this.texture?.dispose();
    this.touch?.texture.dispose();
    this.renderer.dispose();
    this.container?.replaceChildren();
    this.container = null;
  }

  private loadTexture(src: string) {
    const loader = new THREE.TextureLoader();
    loader.load(
      src,
      (texture) => {
      if (!this.container) {
        texture.dispose();
        return;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      const img = texture.image as HTMLImageElement;
      texture.dispose();
      this.adoptImage(img);
    },
      undefined,
      (err) => {
        console.error("[InteractiveParticles] texture load failed:", err);
      },
    );
  }

  private adoptImage(img: BitmapSource) {
    if (!this.container) return;
    this.texture?.dispose();
    this.texture = this.buildSampleTexture(img);
    this.width = (this.texture.image as HTMLCanvasElement).width;
    this.height = (this.texture.image as HTMLCanvasElement).height;
    this.initPoints();
    this.initHitArea();
    this.initTouch();
    this.resize();
    this.show();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.renderer.render(this.scene, this.camera);
      return;
    }
    this.running = true;
    this.tick();
  }

  private lightTheme() {
    return !document.documentElement.classList.contains("dark");
  }

  private particleTint(): THREE.Color {
    const raw = getComputedStyle(this.container ?? document.documentElement).getPropertyValue("--particle-tint").trim();
    return new THREE.Color(raw || "#62e8ff");
  }

  private subjectSourceRect(img: BitmapSource) {
    const maxScan = 480;
    const scale = Math.min(1, maxScan / Math.max(img.width, img.height));
    const w = Math.max(1, Math.floor(img.width * scale));
    const h = Math.max(1, Math.floor(img.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;
    const threshold = this.options.threshold ?? 22;
    let minX = w;
    let minY = h;
    let maxX = 0;
    let maxY = 0;
    let found = false;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const r = data[i] ?? 0;
        const g = data[i + 1] ?? 0;
        const b = data[i + 2] ?? 0;
        const a = data[i + 3] ?? 0;
        const lum = r * 0.21 + g * 0.71 + b * 0.07;
        const max = Math.max(r, g, b);
        if (a > 16 && (lum > threshold || max > threshold + 8)) {
          found = true;
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (!found) return null;
    const padX = Math.round((maxX - minX) * 0.03);
    const padY = Math.round((maxY - minY) * 0.03);
    minX = Math.max(0, minX - padX);
    minY = Math.max(0, minY - padY);
    maxX = Math.min(w - 1, maxX + padX);
    maxY = Math.min(h - 1, maxY + padY);
    return {
      x: (minX / w) * img.width,
      y: (minY / h) * img.height,
      w: ((maxX - minX + 1) / w) * img.width,
      h: ((maxY - minY + 1) / h) * img.height,
    };
  }

  private buildSampleTexture(img: BitmapSource) {
    const source = this.options.cropSubject ? this.subjectSourceRect(img) : null;
    const sx = source?.x ?? 0;
    const sy = source?.y ?? 0;
    const sw = source?.w ?? img.width;
    const sh = source?.h ?? img.height;
    const sampleMax = this.options.sampleMax ?? MAX_SAMPLE_PX;
    const scale = Math.min(1, sampleMax / Math.max(sw, sh));
    const width = Math.max(64, Math.floor(sw * scale));
    const height = Math.max(64, Math.floor(sh * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("2d context unavailable");

    ctx.clearRect(0, 0, width, height);
    ctx.translate(0, height);
    ctx.scale(1, -1);
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  }

  private initPoints() {
    if (!this.texture) return;
    this.disposePoints();

    const threshold = this.options.threshold ?? (this.options.hollow ? 165 : 22);
    const hollow = this.options.hollow === true;
    const numPoints = this.width * this.height;

    const canvas = this.texture.image as HTMLCanvasElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const originalColors = Float32Array.from(imgData.data);

    const spacing = Math.max(1, this.options.dotSpacing ?? 1);
    const cells = new Set<number>();
    const kept: number[] = [];
    for (let i = 0; i < numPoints; i++) {
      if (!isBrightPixel(originalColors, i, threshold, hollow)) continue;
      if (spacing > 1) {
        const x = i % this.width;
        const y = Math.floor(i / this.width);
        const cell = Math.floor(y / spacing) * this.width + Math.floor(x / spacing);
        if (cells.has(cell)) continue;
        cells.add(cell);
      }
      kept.push(i);
    }
    const numVisible = kept.length;

    if (numVisible < 1) {
      console.warn("[InteractiveParticles] no visible particles for image");
      return;
    }

    const uniforms = {
      uTime: { value: 0 },
      uRandom: { value: 1.35 },
      uDepth: { value: hollow ? 0 : 3.5 },
      uSize: { value: this.options.pointSize ?? 2.1 },
      uTextureSize: { value: new THREE.Vector2(this.width, this.height) },
      uTexture: { value: this.texture },
      uTouch: { value: null as THREE.Texture | null },
      uTint: { value: this.particleTint() },
      uLight: { value: this.lightTheme() ? 1 : 0 },
    };

    const material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms,
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      depthTest: false,
      transparent: true,
      blending: THREE.NormalBlending,
    });

    const geometry = new THREE.InstancedBufferGeometry();
    const positions = new Float32Array([
      -0.5, 0.5, 0.0, 0.5, 0.5, 0.0, -0.5, -0.5, 0.0, 0.5, -0.5, 0.0,
    ]);
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 2));
    geometry.setIndex([0, 2, 1, 2, 3, 1]);

    const indices = new Float32Array(numVisible);
    const offsets = new Float32Array(numVisible * 3);
    const angles = new Float32Array(numVisible);

    for (let j = 0; j < kept.length; j++) {
      const i = kept[j] ?? 0;
      offsets[j * 3] = i % this.width;
      offsets[j * 3 + 1] = Math.floor(i / this.width);
      indices[j] = i;
      angles[j] = Math.random() * Math.PI;
    }

    geometry.setAttribute("pindex", new THREE.InstancedBufferAttribute(indices, 1));
    geometry.setAttribute("offset", new THREE.InstancedBufferAttribute(offsets, 3));
    geometry.setAttribute("angle", new THREE.InstancedBufferAttribute(angles, 1));
    geometry.instanceCount = numVisible;

    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.renderOrder = 2;
    this.particlesRoot.add(this.mesh);
  }

  private initHitArea() {
    const geometry = new THREE.PlaneGeometry(this.width, this.height, 1, 1);
    const material = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    this.hitArea = new THREE.Mesh(geometry, material);
    this.particlesRoot.add(this.hitArea);
    this.controls?.objects.push(this.hitArea);
  }

  private initTouch() {
    if (!this.touch) this.touch = new TouchTexture();
    if (this.mesh) {
      const uniforms = (this.mesh.material as THREE.RawShaderMaterial).uniforms;
      const touchUniform = uniforms['uTouch'];
      if (touchUniform) touchUniform.value = this.touch.texture;
    }
  }

  private show() {
    if (!this.mesh) return;
    const uniforms = (this.mesh.material as THREE.RawShaderMaterial).uniforms;
    const size = uniforms['uSize'];
    const random = uniforms['uRandom'];
    const depth = uniforms['uDepth'];
    if (!size || !random || !depth) return;
    const scatter = this.options.scatter ?? 1.05;
    size.value = this.options.pointSize ?? 2.15;
    random.value = scatter * 0.3;
    depth.value = this.options.hollow ? 0 : 1.2;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.to(random, {
      value: scatter,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    if (!this.options.hollow) {
      gsap.to(depth, {
        value: 3.2,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }
    this.controls?.enable();
  }

  private tick = () => {
    if (!this.running) return;
    const delta = this.clock.getDelta();
    this.frame += 1;
    if (this.touch) {
      this.touch.update();
      if (this.options.idleTouch !== false && this.frame % 16 === 0) {
        const phase = (this.mesh?.material as THREE.RawShaderMaterial | undefined)?.uniforms['uTime']?.value ?? 0;
        this.touch.addTouch({
          x: 0.48 + Math.sin(phase * 0.65) * 0.32,
          y: 0.5 + Math.cos(phase * 0.52) * 0.26,
        });
      }
    }
    if (this.mesh) {
      const uniforms = (this.mesh.material as THREE.RawShaderMaterial).uniforms;
      const time = uniforms['uTime'];
      if (time) time.value += delta;
      const light = uniforms['uLight'];
      if (light && this.frame % 20 === 0) light.value = this.lightTheme() ? 1 : 0;
    }
    this.renderer.render(this.scene, this.camera);
    this.raf = requestAnimationFrame(this.tick);
  };

  private onResize = () => this.resize();

  resize() {
    if (!this.container) return;
    const { clientWidth: w, clientHeight: h } = this.container;
    if (w < 1 || h < 1) return;

    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.fovHeight = 2 * Math.tan((this.camera.fov * Math.PI) / 180 / 2) * this.camera.position.z;

    this.controls?.resize(this.container.getBoundingClientRect());

    const fovWidth = this.fovHeight * (w / h);

    if (!this.mesh || !this.hitArea || !this.height) return;
    const containScale = Math.min(fovWidth / this.width, this.fovHeight / this.height) * 0.98;
    const faceH = this.height * containScale;
    const centerShape =
      this.options.centerBelowPx != null && window.innerWidth < this.options.centerBelowPx;
    this.particlesRoot.position.x = 0;
    this.particlesRoot.position.y = centerShape
      ? 0
      : Math.max(0, (this.fovHeight - faceH) * 0.5 - this.fovHeight * 0.015);
    this.mesh.scale.set(containScale, containScale, 1);
    this.hitArea.scale.set(containScale, containScale, 1);
  }

  private disposePoints() {
    if (this.mesh) {
      const uniforms = (this.mesh.material as THREE.RawShaderMaterial).uniforms;
      for (const uniform of Object.values(uniforms)) gsap.killTweensOf(uniform);
      this.particlesRoot.remove(this.mesh);
      this.mesh.geometry.dispose();
      (this.mesh.material as THREE.Material).dispose();
      this.mesh = null;
    }
    if (this.hitArea) {
      this.controls?.objects.splice(this.controls.objects.indexOf(this.hitArea), 1);
      this.particlesRoot.remove(this.hitArea);
      this.hitArea.geometry.dispose();
      (this.hitArea.material as THREE.Material).dispose();
      this.hitArea = null;
    }
  }
}