import type { Attachment } from 'svelte/attachments';

/** Widens the pressed button of a group by 15% and narrows its neighbors by the same amount. */
export const pressWidth: Attachment<HTMLElement> = (node) => {
  /** Resting widths of the buttons that are being resized. */
  const widths = new Map<HTMLElement, number>();
  let pressed = false;
  let timeout: ReturnType<typeof setTimeout>;

  function restore() {
    pressed = false;
    for (const [element, width] of widths) element.style.width = `${width}px`;
  }

  function onpointerdown({ target, button }: PointerEvent) {
    const item = (target as Element).closest<HTMLElement>('button:enabled, a');
    if (
      button !== 0 ||
      item?.parentElement !== node ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;

    const neighbors = [item.previousElementSibling, item.nextElementSibling].filter(
      (element) => element instanceof HTMLElement,
    );
    if (!neighbors.length) return;

    clearTimeout(timeout);
    for (const element of [item, ...neighbors]) {
      if (!widths.has(element)) widths.set(element, element.getBoundingClientRect().width);
      element.style.flex = 'none';
    }
    restore();
    pressed = true;

    // Reading the height also makes the transition start from the resting widths. A neighbor
    // gives up at most about one side of its padding, so that its label still fits.
    const limit = Math.min(...neighbors.map((neighbor) => neighbor.offsetHeight * 0.4));
    const width = widths.get(item)!;
    const change = Math.min((width * 0.15) / neighbors.length, limit);
    item.style.width = `${width + change * neighbors.length}px`;
    for (const neighbor of neighbors) {
      neighbor.style.width = `${widths.get(neighbor)! - change}px`;
    }

    const start = performance.now();
    const release = () => {
      removeEventListener('pointerup', release);
      removeEventListener('pointercancel', release);
      // Quick taps still show most of the change.
      timeout = setTimeout(restore, 80 - (performance.now() - start));
    };
    addEventListener('pointerup', release);
    addEventListener('pointercancel', release);
  }

  function ontransitionend({ target, propertyName }: TransitionEvent) {
    const element = target as HTMLElement;
    if (pressed || propertyName !== 'width' || !widths.delete(element)) return;
    element.style.flex = element.style.width = '';
  }

  node.addEventListener('pointerdown', onpointerdown);
  node.addEventListener('transitionend', ontransitionend);
  return () => {
    node.removeEventListener('pointerdown', onpointerdown);
    node.removeEventListener('transitionend', ontransitionend);
  };
};
