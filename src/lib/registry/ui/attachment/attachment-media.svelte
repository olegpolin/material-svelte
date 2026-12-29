<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const attachmentMediaVariants = tv({
    base: "relative flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-secondary-container text-on-secondary-container group-data-[orientation=vertical]/attachment:w-full group-data-[size=sm]/attachment:w-8 group-data-[size=sm]/attachment:rounded-sm group-data-[size=xs]/attachment:w-6 group-data-[size=xs]/attachment:rounded-xs group-data-[state=error]/attachment:bg-error group-data-[state=error]/attachment:text-on-error [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-6 group-data-[size=sm]/attachment:[&_svg:not([class*='size-'])]:size-5 group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-4",
    variants: {
      variant: {
        icon: '',
        image:
          'transition-opacity effects group-data-[state=error]/attachment:opacity-60 group-data-[state=processing]/attachment:opacity-60 group-data-[state=uploading]/attachment:opacity-60 *:[img]:size-full *:[img]:object-cover',
      },
    },
    defaultVariants: {
      variant: 'icon',
    },
  });

  export type AttachmentMediaVariant = VariantProps<typeof attachmentMediaVariants>['variant'];
</script>

<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'icon',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: AttachmentMediaVariant;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="attachment-media"
  data-variant={variant}
  class={cn(attachmentMediaVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</div>
