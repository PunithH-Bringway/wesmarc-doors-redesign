/** Wide screens with motion allowed: where sections pin and scroll drives them. Match it in CSS media queries. */
export const PIN_MEDIA = "(min-width: 901px) and (prefers-reduced-motion: no-preference)";

/**
 * Calls onProgress with 0..1 while `el` (a tall section with a sticky child) scrolls past:
 * 0 when its top meets the window top, 1 when its bottom meets the window bottom. Returns a cleanup.
 */
export function onPinProgress(el: HTMLElement, onProgress: (p: number) => void) {
  let raf = 0;
  const run = () => {
    raf = 0;
    const r = el.getBoundingClientRect();
    const span = r.height - innerHeight;
    onProgress(span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0);
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(run); };
  run();
  addEventListener("scroll", on, { passive: true });
  addEventListener("resize", on);
  return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
}
