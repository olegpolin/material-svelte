<script lang="ts" module>
  import { type VariantProps, tv } from 'tailwind-variants';

  export const alertVariants = tv({
    base: 'group/alert grid w-full gap-x-4 rounded-md p-4 text-start type-body-md has-data-[slot=alert-action]:sm:grid-cols-[1fr_auto] has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:has-data-[slot=alert-action]:sm:grid-cols-[auto_1fr_auto] *:[svg]:row-span-2 *:[svg]:shrink-0',
    variants: {
      variant: {
        filled: 'bg-surface-container-highest text-on-surface *:[svg]:text-primary',
        tonal: 'bg-secondary-container text-on-secondary-container',
        outlined: 'border border-outline-variant bg-surface text-on-surface *:[svg]:text-primary',
        error: 'bg-error-container text-on-error-container',
      },
    },
    defaultVariants: {
      variant: 'filled',
    },
  });

  export type AlertVariant = VariantProps<typeof alertVariants>['variant'];
</script>

<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'filled',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: AlertVariant;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="alert"
  role="alert"
  class={cn(alertVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</div>
