<script lang="ts">
  import { Icon } from '#lib/components/ui/icon/index.js';
  import removeIcon from '@material-symbols/svg-600/rounded/remove.svg?raw';
  import type { WithElementRef } from '#lib/utils.js';
  import { cn } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="input-otp-separator"
  role="separator"
  class={cn('flex shrink-0 items-center text-on-surface-variant', className)}
  {...restProps}
>
  {#if children}
    {@render children?.()}
  {:else}
    <Icon icon={removeIcon} />
  {/if}
</div>
