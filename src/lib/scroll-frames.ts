export const SCROLL_FRAME_COUNT = 40;

export function scrollFrameSrc(frameIndex: number) {
  const n = Math.min(SCROLL_FRAME_COUNT, Math.max(1, frameIndex + 1));
  return `/hero-scroll/ezgif-frame-${String(n).padStart(3, "0")}.jpg`;
}

export function preloadScrollFrame(frameIndex: number) {
  if (typeof window === "undefined") return;
  const img = new Image();
  img.decoding = "async";
  img.src = scrollFrameSrc(frameIndex);
}