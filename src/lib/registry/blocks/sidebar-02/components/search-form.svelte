<script lang="ts">
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import type { HTMLFormAttributes } from 'svelte/elements';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { cn } from '#lib/utils.js';

  let { class: className, ...restProps }: HTMLFormAttributes = $props();
</script>

<form role="search" class={cn('relative', className)} {...restProps}>
  <Icon
    icon={searchIcon}
    class="pointer-events-none absolute start-4 top-1/2 z-10 -translate-y-1/2 text-on-surface-variant"
  />
  <Sidebar.Input
    type="search"
    placeholder="Search the docs"
    aria-label="Search the docs"
    class="rounded-full ps-12"
  />
</form>
