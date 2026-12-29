import type { Attachment } from 'svelte/attachments';

/** Calls `load` once the element is almost in view. */
export function whenNear(load: () => void): Attachment {
  return (node) => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        load();
        observer.disconnect();
      },
      { rootMargin: '400px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  };
}
