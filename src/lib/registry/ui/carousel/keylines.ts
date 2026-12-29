import type { CarouselAPI, CarouselLayout } from './context.js';

const ANCHOR = 10;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const lerp = (from: number, to: number, progress: number) => from + (to - from) * progress;

/** Finds the widths that fill the carousel with large items closest to the preferred size. */
function arrange(
  layout: CarouselLayout,
  { width, gap, count, itemWidth }: Record<'width' | 'gap' | 'count' | 'itemWidth', number>,
) {
  const preferred = Math.min(itemWidth || (layout === 'multi-browse' ? 186 : width), width);
  const targetSmall = clamp(preferred / 3, 40, 56);
  const targetMedium = (preferred + targetSmall) / 2;
  const smalls = layout === 'centered-hero' ? 2 : 1;
  const maxLarge = layout === 'centered-hero' ? 1 : Math.ceil(width / preferred);

  let sizes = [width];
  let lowestCost = Infinity;
  let priority = 1;
  for (let larges = maxLarge; larges > 0; larges--) {
    for (const mediums of layout === 'multi-browse' ? [1, 0] : [0]) {
      const slots = larges + mediums + smalls;
      if (slots > count) continue;

      // The small items take the difference first, then the medium one, then the large ones.
      const space = width - gap * (slots - 1);
      const rest = space - larges * preferred - mediums * targetMedium;
      const small = clamp(rest / smalls, 40, 56);
      let large = (space - small * (smalls + mediums / 2)) / (larges + mediums / 2);
      let medium = (large + small) / 2;
      if (mediums) {
        const shift = clamp((preferred - large) * larges, -medium / 10, medium / 10);
        medium -= shift;
        large += shift / larges;
      }

      const cost = Math.abs(preferred - large) * priority++;
      if (large <= medium || medium <= small || cost >= lowestCost) continue;
      lowestCost = cost;
      sizes = [
        ...Array<number>(larges).fill(large),
        ...Array<number>(mediums).fill(medium),
        ...Array<number>(smalls).fill(small),
      ];
    }
  }
  return sizes;
}

/**
 * Masks the items of a carousel like Material does. Every item keeps the large size and is clipped
 * to the slot that it scrolls through, so its content does not reflow.
 */
export function keylines(api: CarouselAPI, layout: CarouselLayout, itemWidth = 0) {
  const container = api.containerNode();
  const centered = layout === 'centered-hero';
  let sizes: number[] = [];
  let gap = 0;

  function measure() {
    const width = api.rootNode().clientWidth;
    const slides = api.slideNodes();
    gap = parseFloat(getComputedStyle(container).columnGap) || 0;
    sizes = arrange(layout, { width, gap, count: slides.length, itemWidth });

    // The margin after the last item lets it scroll into the last large slot.
    const slots = centered ? 1 : sizes.length;
    const item = `${sizes[0]}px`;
    const end = `${width - (slots - 1) * (sizes[0] + gap) - sizes[0]}px`;
    if (container.style.getPropertyValue('--carousel-item') !== item) {
      container.style.setProperty('--carousel-item', item);
      container.style.setProperty('--carousel-end', end);
      api.reInit();
    } else {
      render();
    }
  }

  function render() {
    const slides = api.slideNodes();
    const [large] = sizes;
    const small = sizes[sizes.length - 1];
    const step = large + gap;
    const last = slides.length - (centered ? 1 : sizes.length);
    const progress = api.scrollProgress() || 0;
    const position = clamp(progress, 0, 1) * last;
    // Not a multiple of the step, because Embla rounds the size of the items.
    const scrolled = progress * api.internalEngine().limit.length;
    const direction = getComputedStyle(container).direction === 'rtl' ? -1 : 1;

    // At the ends of the carousel, the small slots move to the other side of the large ones.
    const shifts = sizes.filter((size) => size !== large).length;
    const shift = centered
      ? clamp(position, 0, 1) + clamp(position - last + 1, 0, 1)
      : clamp((position - last) / Math.min(shifts, last) + 1, 0, 1) * shifts || 0;
    const shifted = (count: number) => [
      ...sizes.slice(sizes.length - count).reverse(),
      ...sizes.slice(0, sizes.length - count),
    ];
    const from = shifted(Math.floor(shift));
    const to = shifted(Math.ceil(shift));
    const slots = from.map((size, index) => lerp(size, to[index], shift % 1));

    // Outside of the carousel, items shrink to a small anchor.
    const widths = [ANCHOR, ...slots, ANCHOR];
    const starts = [-ANCHOR - gap];
    for (const width of widths) starts.push(starts[starts.length - 1] + width + gap);

    slides.forEach((slide, index) => {
      const slot = clamp(index - position + (centered ? shift : 0) + 1, 0, widths.length - 1);
      const before = Math.floor(slot);
      const after = Math.ceil(slot);
      const width = lerp(widths[before], widths[after], slot - before);
      const start = lerp(starts[before], starts[after], slot - before);
      const mask = (large - width) / 2;
      const offset = start - mask - (index * step - scrolled);

      slide.style.transform = `translateX(${offset * direction}px)`;
      slide.style.clipPath = `inset(0 ${mask}px round 28px)`;
      slide.style.setProperty('--carousel-mask', `${mask}px`);
      slide.style.setProperty(
        '--carousel-progress',
        `${large > small ? clamp((2 * width - large - small) / (large - small), 0, 1) : 1}`,
      );
    });
  }

  api.on('reInit', measure).on('scroll', render).on('slidesChanged', measure);
  measure();

  return () => {
    api.off('reInit', measure).off('scroll', render).off('slidesChanged', measure);
    container.style.removeProperty('--carousel-item');
    container.style.removeProperty('--carousel-end');
    for (const slide of api.slideNodes()) {
      for (const property of ['transform', 'clip-path', '--carousel-mask', '--carousel-progress']) {
        slide.style.removeProperty(property);
      }
    }
  };
}
