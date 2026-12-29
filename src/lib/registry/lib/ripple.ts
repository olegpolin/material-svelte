import type { Attachment } from 'svelte/attachments';

const properties = [
  { name: '--ripple-size', syntax: '<length>', initialValue: '0px' },
  { name: '--ripple-opacity', syntax: '<percentage>', initialValue: '0%' },
];

let registered = false;

/** Makes the custom properties behind the `state-layer` utility animatable. */
function register() {
  if (registered) return;
  registered = true;
  for (const property of properties) {
    try {
      CSS.registerProperty({ ...property, inherits: false });
    } catch {
      // Already registered, for example after a hot reload.
    }
  }
}

/** Material press ripple. Use on an element with the `state-layer` class. */
export const ripple: Attachment<HTMLElement> = (node) => {
  register();

  function onpointerdown(event: PointerEvent) {
    if (event.button !== 0 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const { left, top, width, height } = node.getBoundingClientRect();
    node.style.setProperty('--ripple-x', `${event.clientX - left}px`);
    node.style.setProperty('--ripple-y', `${event.clientY - top}px`);

    const radius = Math.max(Math.hypot(width, height) * 1.5, 75);
    const pseudoElement = '::before';
    node.animate(
      { '--ripple-size': [`${radius * 0.2}px`, `${radius}px`] },
      { pseudoElement, duration: 450, easing: 'cubic-bezier(0.2, 0, 0, 1)', fill: 'forwards' },
    );
    const press = node.animate(
      { '--ripple-opacity': ['0%', '10%'] },
      { pseudoElement, duration: 105, fill: 'forwards' },
    );

    const pressed = performance.now();
    const release = () => {
      removeEventListener('pointerup', release);
      removeEventListener('pointercancel', release);
      // Quick taps still show the ripple.
      const delay = Math.max(0, 225 - (performance.now() - pressed));
      node.animate(
        { '--ripple-opacity': ['10%', '0%'] },
        { pseudoElement, duration: 375, delay, fill: 'forwards' },
      ).onfinish = () => press.cancel();
    };
    addEventListener('pointerup', release);
    addEventListener('pointercancel', release);
  }

  node.addEventListener('pointerdown', onpointerdown);
  return () => node.removeEventListener('pointerdown', onpointerdown);
};
