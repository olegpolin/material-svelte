<script lang="ts" module>
  import { type VariantProps, tv } from 'tailwind-variants';

  export const sliderVariants = tv({
    base: 'group/slider relative block h-(--handle) w-full cursor-pointer touch-none select-none after:absolute after:inset-x-0 after:-inset-y-0.5 data-disabled:cursor-default data-vertical:h-full data-vertical:min-h-40 data-vertical:w-(--handle)',
    variants: {
      size: {
        xs: '[--corner:8px] [--handle:44px] [--track:16px]',
        sm: '[--corner:8px] [--handle:44px] [--track:24px]',
        md: '[--corner:12px] [--handle:52px] [--icon-size:24px] [--track:40px]',
        lg: '[--corner:16px] [--handle:68px] [--icon-size:24px] [--track:56px]',
        xl: '[--corner:28px] [--handle:108px] [--icon-size:32px] [--track:96px]',
      },
    },
    defaultVariants: {
      size: 'xs',
    },
  });

  export type SliderSize = VariantProps<typeof sliderVariants>['size'];
</script>

<script lang="ts">
  import { Slider as SliderPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    value = $bindable(),
    type,
    min = 0,
    max = 100,
    step = 1,
    orientation = 'horizontal',
    size = 'xs',
    centered = false,
    stops = false,
    valueIndicator = false,
    icon,
    class: className,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    thumbLabels,
    ...restProps
  }: WithoutChildrenOrChild<SliderPrimitive.RootProps> & {
    size?: SliderSize;
    /** Fills the track from the middle instead of the start. For a single thumb. */
    centered?: boolean;
    /** Shows a dot at every step. */
    stops?: boolean;
    /** Shows the value above the thumb while it is moved. Pass a function to format it. */
    valueIndicator?: boolean | ((value: number) => string);
    /** Icon inside the start of the track. For sizes `md` and up. */
    icon?: Snippet;
    /** An accessible name for each thumb, when there is more than one. */
    thumbLabels?: string[];
  } = $props();

  // Half of the 4px handle plus the 6px gap.
  const GAP = 8;

  const vertical = $derived(orientation === 'vertical');
  const full = $derived(vertical ? '100cqh' : '100cqw');
  const values = $derived(
    (Array.isArray(value) ? value : [value ?? min]).toSorted((a, b) => a - b),
  );
  const steps = $derived(
    Array.isArray(step)
      ? step
      : Array.from(
          { length: stops ? Math.floor((max - min) / step) + 1 : 0 },
          (_, i) => min + i * step,
        ),
  );
  const ends = $derived(type === 'multiple' || centered ? [min, max] : [max]);

  const fraction = (value: number) => (value - min) / (max - min || 1);

  function stopPosition(value: number) {
    return `calc(var(--corner) + (${full} - 2 * var(--corner)) * ${fraction(value)})`;
  }

  // With stops, the thumb lines up with the dots, except at the ends.
  function position(value: number) {
    return stops && value > min && value < max
      ? stopPosition(value)
      : `calc(${full} * ${fraction(value)})`;
  }

  const segments = $derived.by(() => {
    const center = (min + max) / 2;
    const points = centered ? [values[0], center].toSorted((a, b) => a - b) : values;

    return Array.from({ length: points.length + 1 }, (_, i) => {
      const from = points[i - 1];
      const to = points[i];
      const active = ends.length > 1 ? from !== undefined && to !== undefined : i === 0;
      const gap = (point: number) =>
        centered && active && point === center && values[0] !== center ? 0 : GAP;

      return {
        active,
        dots: active ? steps.filter((step) => !ends.includes(step)) : stops ? steps : ends,
        from: from === undefined ? '0px' : `calc(${position(from)} + ${gap(from)}px)`,
        to: to === undefined ? '0px' : `calc(${full} - ${position(to)} + ${gap(to)}px)`,
        startCorner: from === undefined ? 'var(--corner)' : '2px',
        endCorner: to === undefined ? 'var(--corner)' : '2px',
      };
    });
  });

  // Dragging also focuses the thumb, but only the keyboard shows the focus ring.
  let keyboard = $state(true);
</script>

<!--
Discriminated Unions + Destructing (required for bindable) do not
get along, so we shut typescript up by casting `value` to `never`.
-->
<SliderPrimitive.Root
  bind:ref
  bind:value={value as never}
  type={type as never}
  {min}
  {max}
  {step}
  {orientation}
  thumbPositioning="exact"
  {...restProps}
>
  {#snippet child({ props, thumbItems })}
    <span
      {...props}
      dir={(props.dir as 'ltr' | 'rtl' | undefined) ?? 'ltr'}
      data-slot="slider"
      data-size={size}
      data-keyboard={keyboard || undefined}
      class={cn(sliderVariants({ size }), className)}
      onpointerdowncapture={() => (keyboard = false)}
      onkeydowncapture={() => (keyboard = true)}
      onkeyupcapture={() => (keyboard = true)}
    >
      <span class="[container-type:size] absolute inset-0">
        {#each segments as segment, i (i)}
          <span
            data-slot={segment.active ? 'slider-range' : 'slider-track'}
            style:--from={segment.from}
            style:--to={segment.to}
            style:--start-corner={segment.startCorner}
            style:--end-corner={segment.endCorner}
            class={cn(
              'absolute overflow-hidden',
              vertical
                ? 'top-(--to) bottom-(--from) left-1/2 w-(--track) -translate-x-1/2 rounded-t-(--end-corner) rounded-b-(--start-corner)'
                : 'start-(--from) end-(--to) top-1/2 h-(--track) -translate-y-1/2 rounded-s-(--start-corner) rounded-e-(--end-corner)',
              segment.active
                ? 'bg-primary text-on-primary group-data-disabled/slider:bg-on-surface/38 group-data-disabled/slider:text-inverse-on-surface'
                : 'bg-secondary-container text-on-secondary-container group-data-disabled/slider:bg-on-surface/12 group-data-disabled/slider:text-on-surface',
            )}
          >
            {#each segment.dots as stop (stop)}
              <span
                style:--stop="calc({stopPosition(stop)} - var(--from))"
                class={cn(
                  'absolute size-1 rounded-full bg-current',
                  vertical
                    ? 'bottom-(--stop) left-1/2 -translate-x-1/2 translate-y-1/2'
                    : 'start-(--stop) top-1/2 -translate-1/2 rtl:translate-x-1/2',
                )}
              ></span>
            {/each}
            {#if icon}
              <span
                class={cn(
                  "absolute [&_svg:not([class*='size-'])]:size-(--icon-size)",
                  vertical
                    ? 'bottom-[calc(10px-var(--from))] left-1/2 -translate-x-1/2'
                    : 'start-[calc(10px-var(--from))] top-1/2 -translate-y-1/2',
                )}
              >
                {@render icon()}
              </span>
            {/if}
          </span>
        {/each}
        {#each thumbItems as thumb (thumb.index)}
          <SliderPrimitive.Thumb index={thumb.index}>
            {#snippet child({ props })}
              <span
                {...props}
                style={undefined}
                style:--position={position(thumb.value)}
                data-slot="slider-thumb"
                aria-label={thumbLabels?.[thumb.index] ?? ariaLabel}
                aria-labelledby={ariaLabelledby}
                aria-valuetext={
                  typeof valueIndicator === 'function' ? valueIndicator(thumb.value) : undefined
                }
                class={cn(
                  'group/thumb absolute rounded-full bg-primary outline-secondary transition-[width,height] effects-fast group-not-data-keyboard/slider:outline-none group-data-disabled/slider:bg-on-surface/38 focus-visible:z-10 focus-visible:outline-3 focus-visible:outline-offset-2 data-active:z-10',
                  vertical
                    ? 'bottom-(--position) left-0 h-1 w-full translate-y-1/2 group-data-keyboard/slider:focus-visible:h-0.5 data-active:h-0.5'
                    : 'start-(--position) top-0 h-full w-1 -translate-x-1/2 group-data-keyboard/slider:focus-visible:w-0.5 rtl:translate-x-1/2 data-active:w-0.5',
                )}
              >
                {#if valueIndicator}
                  <span
                    data-slot="slider-value"
                    class={cn(
                      'pointer-events-none absolute flex h-11 min-w-12 scale-0 items-center justify-center rounded-full bg-inverse-surface px-4 type-label-lg text-inverse-on-surface tabular-nums opacity-0 transition-[scale,opacity] effects-fast group-data-keyboard/slider:group-focus-visible/thumb:scale-100 group-data-keyboard/slider:group-focus-visible/thumb:opacity-100 group-data-keyboard/slider:group-focus-visible/thumb:spring-fast group-data-active/thumb:scale-100 group-data-active/thumb:opacity-100 group-data-active/thumb:spring-fast motion-reduce:transition-none',
                      vertical
                        ? 'end-full top-1/2 me-3 origin-right -translate-y-1/2 rtl:origin-left'
                        : 'bottom-full left-1/2 mb-3 origin-bottom -translate-x-1/2',
                    )}
                  >
                    {typeof valueIndicator === 'function'
                      ? valueIndicator(thumb.value)
                      : thumb.value}
                  </span>
                {/if}
              </span>
            {/snippet}
          </SliderPrimitive.Thumb>
        {/each}
      </span>
    </span>
  {/snippet}
</SliderPrimitive.Root>
