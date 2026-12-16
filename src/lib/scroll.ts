/** Time limit for the anchor to appear and for the images to load */
const SETTLE_MS = 10_000;

/** Input that shows that the reader now controls the scroll position */
const USER_EVENTS = ['wheel', 'touchstart', 'pointerdown', 'keydown'];

/**
 * Scrolls smoothly to the element of the location hash. Aims again while the layout of `container`
 * changes. The Markdown components set their ids after the mount, and lazy images above the target
 * move it when they load.
 *
 * @returns A function that stops the observation
 */
export function scrollToHash(container: HTMLElement): () => void {
  const id = window.location.hash.slice(1);

  if (!id) {
    return () => {};
  }

  const align = () =>
    document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'smooth' });

  const resize = new ResizeObserver(align);
  const mutation = new MutationObserver(align);

  const stop = () => {
    resize.disconnect();
    mutation.disconnect();
    clearTimeout(timer);
    USER_EVENTS.forEach((event) => window.removeEventListener(event, stop));
  };

  const timer = setTimeout(stop, SETTLE_MS);
  USER_EVENTS.forEach((event) => window.addEventListener(event, stop, { passive: true }));
  resize.observe(container);
  mutation.observe(container, { subtree: true, attributeFilter: ['id'] });
  align();

  return stop;
}
