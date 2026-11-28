import * as THREE from "three";

type MovePayload = { intersectionData: THREE.Intersection | null };

export class InteractiveControls {
  private enabled = false;
  private readonly camera: THREE.Camera;
  private readonly el: HTMLElement;
  private readonly plane = new THREE.Plane();
  private readonly raycaster = new THREE.Raycaster();
  private readonly mouse = new THREE.Vector2();
  readonly objects: THREE.Object3D[] = [];
  private rect: DOMRect = new DOMRect(0, 0, 1, 1);
  private onMoveCallback: ((payload: MovePayload) => void) | null = null;

  constructor(camera: THREE.Camera, el: HTMLElement) {
    this.camera = camera;
    this.el = el;
  }

  set onMove(fn: ((payload: MovePayload) => void) | null) {
    this.onMoveCallback = fn;
  }

  enable() {
    if (this.enabled) return;
    this.el.addEventListener("pointermove", this.handleMove, { passive: true });
    this.el.addEventListener("pointerdown", this.handleMove, { passive: true });
    this.enabled = true;
  }

  disable() {
    if (!this.enabled) return;
    this.el.removeEventListener("pointermove", this.handleMove);
    this.el.removeEventListener("pointerdown", this.handleMove);
    this.enabled = false;
  }

  resize(rect?: DOMRect) {
    this.rect = rect ?? this.el.getBoundingClientRect();
  }

  private handleMove = (e: PointerEvent) => {
    this.rect = this.el.getBoundingClientRect();
    const x = e.clientX - this.rect.left;
    const y = e.clientY - this.rect.top;
    this.mouse.x = (x / this.rect.width) * 2 - 1;
    this.mouse.y = -(y / this.rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(this.objects);
    const intersectionData = intersects[0] ?? null;
    if (intersectionData?.uv) {
      this.onMoveCallback?.({ intersectionData });
      return;
    }

    const fallbackUv = new THREE.Vector2((x / this.rect.width), 1 - y / this.rect.height);
    this.onMoveCallback?.({
      intersectionData: { uv: fallbackUv } as THREE.Intersection,
    });
  };
}