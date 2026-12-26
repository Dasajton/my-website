/** Room for the sticky header plus a little air. */
const HEADER = 80;
const DURATION = 550;

/**
 * Opening a unit closes the one above it, which would drag the clicked panel
 * out of view. This scrolls along so the panel stays under the pointer.
 */
export function holdPanel(root: HTMLElement): () => void {
  let frame = 0;
  const stop = () => cancelAnimationFrame(frame);

  function onClick(event: Event) {
    const panel = (event.target as Element).closest("summary");
    if (!panel) return;
    stop();
    const top = Math.max(panel.getBoundingClientRect().top, HEADER);
    const begin = performance.now();
    const follow = () => {
      const drift = panel.getBoundingClientRect().top - top;
      if (Math.abs(drift) >= 1) {
        window.scrollBy({ top: drift, behavior: "instant" });
      }
      if (performance.now() - begin < DURATION) {
        frame = requestAnimationFrame(follow);
      }
    };
    frame = requestAnimationFrame(follow);
  }

  // Keyboard activation of a <summary> also fires "click".
  root.addEventListener("click", onClick);
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchmove", stop, { passive: true });

  return () => {
    stop();
    root.removeEventListener("click", onClick);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchmove", stop);
  };
}
