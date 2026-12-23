export function initBackground(reducedMotion: boolean): void {
    const ambientBackground = document.querySelector<HTMLElement>(".ambient-background");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    if (!ambientBackground || !finePointer.matches || reducedMotion) return;

    let pointerFrame = 0;
    window.addEventListener("pointermove", (event: PointerEvent) => {
      if (pointerFrame !== 0) return;

      pointerFrame = window.requestAnimationFrame(() => {
        ambientBackground.style.setProperty("--pointer-x", `${event.clientX}px`);
        ambientBackground.style.setProperty("--pointer-y", `${event.clientY}px`);
        ambientBackground.classList.add("has-pointer");
        pointerFrame = 0;
      });
    }, { passive: true });

    document.documentElement.addEventListener("pointerleave", () => {
      ambientBackground.classList.remove("has-pointer");
    });
}
