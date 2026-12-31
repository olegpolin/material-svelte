<script lang="ts">
  import menuIcon from '@material-symbols/svg-600/rounded/menu.svg?raw';
  import menuOpenIcon from '@material-symbols/svg-600/rounded/menu_open.svg?raw';
  import type { ComponentProps } from 'svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { cn } from '#lib/utils.js';
  import { getNavigationRail } from './context.js';

  let {
    ref = $bindable(null),
    class: className,
    onclick,
    ...restProps
  }: ComponentProps<typeof Button> & {
    onclick?: (event: MouseEvent) => void;
  } = $props();

  const rail = getNavigationRail();
</script>

<Button
  bind:ref
  data-slot="navigation-rail-trigger"
  variant="text"
  size="icon-sm"
  aria-label="Toggle navigation"
  aria-expanded={rail.expanded}
  class={cn('my-1 ms-7', className)}
  onclick={(event) => {
    onclick?.(event);
    rail.expanded = !rail.expanded;
  }}
  {...restProps}
>
  <Icon icon={rail.expanded ? menuOpenIcon : menuIcon} class="rtl:-scale-x-100" />
</Button>
