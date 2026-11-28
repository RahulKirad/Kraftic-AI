import * as THREE from "three";
import { galaxyFragmentShader, galaxyVertexShader } from "@/lib/interactive-particles/shaders";

/** Dotted spiral that fills its container and slowly turns. */
export class GalaxyField {
  private container: HTMLElement | null = null;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(50, 1, 1, 10000);
  private readonly renderer: THREE.WebGLRenderer;
  private readonly points: THREE.Points;
  private raf = 0;
  private running = false;
  private frame = 0;
  private readonly clock = new THREE.Clock(true);

  constructor() {
    this.camera.position.z = 300;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.points = this.createPoints();
    this.scene.add(this.points);
  }

  mount(container: HTMLElement) {
    this.container = container;
    container.appendChild(this.renderer.domElement);
    this.resize();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.renderer.render(this.scene, this.camera);
      return;
    }
    this.running = true;
    this.tick();
  }

  unmount() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.scene.remove(this.points);
    this.points.geometry.dispose();
    (this.points.material as THREE.Material).dispose();
    this.renderer.dispose();
    this.container?.replaceChildren();
    this.container = null;
  }

  resize() {
    if (!this.container) return;
    const { clientWidth: w, clientHeight: h } = this.container;
    if (w < 1 || h < 1) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const fovHeight = 2 * Math.tan((this.camera.fov * Math.PI) / 180 / 2) * this.camera.position.z;
    const fovWidth = fovHeight * (w / h);
    this.points.scale.set(fovWidth * 0.92, fovHeight * 0.92, 1);
  }

  private tint() {
    const raw = getComputedStyle(document.documentElement).getPropertyValue("--particle-tint").trim();
    return new THREE.Color(raw || "#62e8ff");
  }

  private createPoints() {
    const count = 3200;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const seed = Math.random();
      let x: number;
      let y: number;
      if (seed > 0.42) {
        x = (Math.random() - 0.5) * 2;
        y = (Math.random() - 0.5) * 2;
      } else {
        const arm = i % 3;
        const radius = Math.pow(Math.random(), 0.55);
        const angle = (arm / 3) * Math.PI * 2 + radius * 4.2 + (Math.random() - 0.5) * 0.6;
        const spread = 0.05 + radius * 0.08;
        x = Math.cos(angle) * radius + (Math.random() - 0.5) * spread;
        y = Math.sin(angle) * radius * 0.72 + (Math.random() - 0.5) * spread;
      }
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = 0;
      seeds[i] = seed;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    const material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: {
        uTime: { value: 0 },
        uLight: { value: document.documentElement.classList.contains("dark") ? 0 : 1 },
        uTint: { value: this.tint() },
      },
      vertexShader: galaxyVertexShader,
      fragmentShader: galaxyFragmentShader,
      transparent: true,
      depthTest: false,
      blending: THREE.NormalBlending,
    });
    return new THREE.Points(geometry, material);
  }

  private tick = () => {
    if (!this.running) return;
    const delta = this.clock.getDelta();
    this.frame += 1;
    const uniforms = (this.points.material as THREE.RawShaderMaterial).uniforms;
    const time = uniforms["uTime"];
    const light = uniforms["uLight"];
    if (time) time.value += delta;
    if (light && this.frame % 20 === 0) light.value = document.documentElement.classList.contains("dark") ? 0 : 1;
    this.points.rotation.z += delta * 0.045;
    this.renderer.render(this.scene, this.camera);
    this.raf = requestAnimationFrame(this.tick);
  };
}
