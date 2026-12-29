<script lang="ts" module>
  import { tv } from 'tailwind-variants';

  export const fabMenuTriggerVariants = tv({
    // The size and the corners spring, while the colors in between fade.
    base: 'grid min-w-0 place-items-center p-0 [&_svg]:transition-[width,height,opacity,rotate] [&_svg]:spring-fast transition-[width,background-color,height,color,border-radius,box-shadow] duration-[359ms,231ms] ease-[var(--ease-spring-fast),var(--ease-effects)] motion-reduce:duration-[0s,231ms] data-[state=open]:size-14 data-[state=open]:rounded-2xl data-[state=open]:[--icon-size:20px]',
    variants: {
      variant: {
        primary: 'data-[state=open]:bg-primary data-[state=open]:text-on-primary',
        secondary: 'data-[state=open]:bg-secondary data-[state=open]:text-on-secondary',
        tertiary: 'data-[state=open]:bg-tertiary data-[state=open]:text-on-tertiary',
      },
      size: {
        sm: 'size-14',
        md: 'size-20',
        lg: 'size-24',
      },
    },
  });
</script>

<script lang="ts">
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
  import { Fab } from '#lib/components/ui/fab/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { cn } from '#lib/utils.js';
  import { getFabMenuCtx } from './fab-menu.svelte';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: DropdownMenuPrimitive.TriggerProps = $props();

  const ctx = $derived(getFabMenuCtx()());
</script>

<!-- Keeps the space of the FAB, so that the close button and the menu stay in the same corner. -->
<div
  data-slot="fab-menu-trigger"
  class={cn(
    'flex',
    { sm: 'size-14', md: 'size-20', lg: 'size-24' }[ctx.size!],
    { start: 'justify-start', center: 'justify-center', end: 'justify-end' }[ctx.align],
    className,
  )}
>
  <DropdownMenuPrimitive.Trigger bind:ref {...restProps}>
    {#snippet child({ props })}
      <Fab
        {...props}
        variant="{ctx.variant}-container"
        size={ctx.size}
        class={fabMenuTriggerVariants({ variant: ctx.variant, size: ctx.size })}
      >
        <span
          class="col-start-1 row-start-1 transition-[opacity,rotate] spring-fast group-data-[state=open]/fab:rotate-45 group-data-[state=open]/fab:opacity-0"
        >
          {@render children?.()}
        </span>
        <Icon
          icon={closeIcon}
          class="col-start-1 row-start-1 -rotate-45 opacity-0 group-data-[state=open]/fab:rotate-0 group-data-[state=open]/fab:opacity-100"
        />
      </Fab>
    {/snippet}
  </DropdownMenuPrimitive.Trigger>
</div>
