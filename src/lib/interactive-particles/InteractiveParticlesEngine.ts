import gsap from "gsap";
import * as THREE from "three";
import { InteractiveControls } from "@/lib/interactive-particles/InteractiveControls";
import { particleFragmentShader, particleVertexShader } from "@/lib/interactive-particles/shaders";
import { TouchTexture } from "@/lib/interactive-particles/TouchTexture";

type EngineOptions = {
  imageSrc: string;
  threshold?: number;
};

const MAX_SAMPLE_PX = 560;

function isBrightPixel(data: Float32Array, index: number, lumThreshold: number) {
  const r = data[index * 4] ?? 0;
  const g = data[index * 4 + 1] ?? 0;
  const b = data[index * 4 + 2] ?? 0;
  const a = data[index * 4 + 3] ?? 0;
  const lum = r * 0.21 + g * 0.71 + b * 0.07;
  const max = Math.max(r, g, b);
  return a > 16 && (lum > lumThreshold || max > lumThreshold + 8);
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
    this.loadTexture(this.options.imageSrc);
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
      this.texture = this.buildSampleTexture(img);
      texture.dispose();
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
    },
      undefined,
      (err) => {
        console.error("[InteractiveParticles] texture load failed:", err);
      },
    );
  }

  private particleTint(): THREE.Color {
    return new THREE.Color(getComputedStyle(this.container ?? document.documentElement).getPropertyValue("--particle-tint").trim());
  }

  private buildSampleTexture(img: HTMLImageElement) {
    const scale = Math.min(1, MAX_SAMPLE_PX / Math.max(img.width, img.height));
    const width = Math.max(64, Math.floor(img.width * scale));
    const height = Math.max(64, Math.floor(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("2d context unavailable");

    ctx.clearRect(0, 0, width, height);
    ctx.translate(0, height);
    ctx.scale(1, -1);
    ctx.drawImage(img, 0, 0, width, height);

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

    const threshold = this.options.threshold ?? 22;
    const numPoints = this.width * this.height;

    const canvas = this.texture.image as HTMLCanvasElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const originalColors = Float32Array.from(imgData.data);

    let numVisible = 0;
    for (let i = 0; i < numPoints; i++) {
      if (isBrightPixel(originalColors, i, threshold)) numVisible++;
    }

    if (numVisible < 1) {
      console.warn("[InteractiveParticles] no visible particles for image");
      return;
    }

    const uniforms = {
      uTime: { value: 0 },
      uRandom: { value: 1.35 },
      uDepth: { value: 3.5 },
      uSize: { value: 2.1 },
      uTextureSize: { value: new THREE.Vector2(this.width, this.height) },
      uTexture: { value: this.texture },
      uTouch: { value: null as THREE.Texture | null },
      uTint: { value: this.particleTint() },
    };

    const material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms,
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      depthTest: false,
      transparent: true,
      blending: THREE.AdditiveBlending,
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

    for (let i = 0, j = 0; i < numPoints; i++) {
      if (!isBrightPixel(originalColors, i, threshold)) continue;
      offsets[j * 3] = i % this.width;
      offsets[j * 3 + 1] = Math.floor(i / this.width);
      indices[j] = i;
      angles[j] = Math.random() * Math.PI;
      j++;
    }

    geometry.setAttribute("pindex", new THREE.InstancedBufferAttribute(indices, 1));
    geometry.setAttribute("offset", new THREE.InstancedBufferAttribute(offsets, 3));
    geometry.setAttribute("angle", new THREE.InstancedBufferAttribute(angles, 1));
    geometry.instanceCount = numVisible;

    this.mesh = new THREE.Mesh(geometry, material);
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
    size.value = 2.15;
    random.value = 1.35;
    depth.value = 3.5;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.to(random, {
      value: 2.25,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    gsap.to(depth, {
      value: 5.5,
      duration: 3.6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    this.controls?.enable();
  }

  private tick = () => {
    if (!this.running) return;
    const delta = this.clock.getDelta();
    this.frame += 1;
    if (this.touch) {
      this.touch.update();
      if (this.frame % 16 === 0) {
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

    if (!this.mesh || !this.hitArea || !this.height) return;
    const viewW = this.container?.clientWidth ?? w;
    const fovWidth = this.fovHeight * (viewW / h);
    const containScale = Math.min(fovWidth / this.width, this.fovHeight / this.height) * 1.08;
    this.particlesRoot.position.x = viewW >= 768 ? fovWidth * 0.2 : 0;
    this.particlesRoot.position.y = -this.fovHeight * 0.04;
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