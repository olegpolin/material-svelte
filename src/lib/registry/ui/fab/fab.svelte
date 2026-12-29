<script lang="ts" module>
  import { type VariantProps, tv } from 'tailwind-variants';

  export const fabVariants = tv({
    base: "group/fab state-layer focus-ring inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap shadow-md transition-[box-shadow] effects outline-none select-none hover:not-active:shadow-lg [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-(--icon-size)",
    variants: {
      variant: {
        'primary-container': 'bg-primary-container text-on-primary-container',
        'secondary-container': 'bg-secondary-container text-on-secondary-container',
        'tertiary-container': 'bg-tertiary-container text-on-tertiary-container',
        primary: 'bg-primary text-on-primary',
        secondary: 'bg-secondary text-on-secondary',
        tertiary: 'bg-tertiary text-on-tertiary',
      },
      size: {
        sm: 'h-14 min-w-14 rounded-lg px-4 type-title-md [--icon-label-space:8px] [--icon-size:24px]',
        md: 'h-20 min-w-20 rounded-xl px-6.5 type-title-lg [--icon-label-space:12px] [--icon-size:28px]',
        lg: 'h-24 min-w-24 rounded-2xl px-7 type-headline-sm [--icon-label-space:16px] [--icon-size:36px]',
      },
    },
    defaultVariants: {
      variant: 'primary-container',
      size: 'sm',
    },
  });

  export type FabVariant = VariantProps<typeof fabVariants>['variant'];
  export type FabSize = VariantProps<typeof fabVariants>['size'];
</script>

<script lang="ts">
  import { Button as ButtonPrimitive } from 'bits-ui';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'primary-container',
    size = 'sm',
    label,
    expanded = true,
    children,
    ...restProps
  }: ButtonPrimitive.RootProps & {
    variant?: FabVariant;
    size?: FabSize;
    /** Makes this an extended FAB. */
    label?: string;
    /** Whether the label is visible. */
    expanded?: boolean;
  } = $props();

  let labelWidth = $state<number>();
</script>

<ButtonPrimitive.Root
  bind:ref
  data-slot="fab"
  class={cn(fabVariants({ variant, size }), className)}
  {@attach ripple}
  {...restProps}
>
  {@render children?.()}
  {#if label}
    <span
      class={[
        'overflow-hidden transition-[width,opacity] duration-[359ms,150ms] ease-[var(--ease-spring-fast),var(--ease-effects)] motion-reduce:duration-0',
        !expanded && 'opacity-0',
      ]}
      style:width={expanded ? labelWidth && `${labelWidth}px` : '0px'}
    >
      <span bind:offsetWidth={labelWidth} class="inline-block ps-(--icon-label-space)">
        {label}
      </span>
    </span>
  {/if}
</ButtonPrimitive.Root>
