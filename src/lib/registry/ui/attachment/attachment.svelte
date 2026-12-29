<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const attachmentVariants = tv({
    base: 'group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 bg-surface-container-high text-on-surface transition-colors effects data-[state=error]:bg-error-container data-[state=error]:text-on-error-container data-[state=idle]:border data-[state=idle]:border-dashed data-[state=idle]:border-outline data-[state=idle]:bg-transparent',
    variants: {
      size: {
        md: 'gap-3 rounded-xl p-2 data-[state=idle]:p-1.75',
        sm: 'gap-2 rounded-lg p-1.5 data-[state=idle]:p-1.25',
        xs: 'gap-2 rounded-sm p-1 data-[state=idle]:p-0.75',
      },
      orientation: {
        horizontal: 'min-w-40 items-center',
        vertical: 'w-24 flex-col gap-2 has-data-[slot=attachment-content]:w-32',
      },
    },
    defaultVariants: {
      size: 'md',
      orientation: 'horizontal',
    },
  });

  export type AttachmentSize = VariantProps<typeof attachmentVariants>['size'];
  export type AttachmentOrientation = VariantProps<typeof attachmentVariants>['orientation'];
  export type AttachmentState = 'idle' | 'uploading' | 'processing' | 'error' | 'done';
</script>

<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    state = 'done',
    size = 'md',
    orientation = 'horizontal',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    state?: AttachmentState;
    size?: AttachmentSize;
    orientation?: AttachmentOrientation;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="attachment"
  data-state={state}
  data-size={size}
  data-orientation={orientation}
  class={cn(attachmentVariants({ size, orientation }), className)}
  {...restProps}
>
  {@render children?.()}
</div>
