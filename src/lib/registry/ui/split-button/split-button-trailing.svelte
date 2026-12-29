<script lang="ts">
  import menuIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import { Button, type ButtonProps } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { cn } from '#lib/utils.js';
  import { getSplitButtonCtx } from './split-button.svelte';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: Omit<ButtonProps, 'variant' | 'size' | 'shape' | 'width'> = $props();

  const ctx = $derived(getSplitButtonCtx()());
</script>

<Button
  bind:ref
  data-slot="split-button-trailing"
  variant={ctx.variant}
  size="icon-{ctx.size}"
  class={cn(
    'min-w-12 rounded-s-(--inner) [--corner-pressed:var(--corner-rest)] not-disabled:hover:rounded-s-(--inner-active) focus-visible:z-10 focus-visible:rounded-s-(--inner-active) not-disabled:active:rounded-s-(--inner-active) data-[size=icon-lg]:[--icon-size:38px] data-[size=icon-md]:[--icon-size:26px] data-[size=icon-sm]:[--icon-size:22px] data-[size=icon-xl]:[--icon-size:50px] data-[size=icon-xs]:[--icon-size:22px] data-[state=open]:rounded-s-(--corner-full) data-[state=open]:[--state-opacity:10%]',
    className,
  )}
  {...restProps}
>
  {#if children}
    {@render children()}
  {:else}
    <Icon
      icon={menuIcon}
      class="translate-x-(--menu-icon-offset) transition-[rotate,translate] effects group-data-[state=open]/button:translate-x-0 group-data-[state=open]/button:rotate-180 motion-reduce:transition-none rtl:-translate-x-(--menu-icon-offset) rtl:group-data-[state=open]/button:translate-x-0"
    />
  {/if}
</Button>
