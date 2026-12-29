<script lang="ts">
  import expandIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import type { Collapsible as CollapsiblePrimitive } from 'bits-ui';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithoutChild } from '#lib/utils.js';
  import TraceIcon from './trace-icon.svelte';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithoutChild<CollapsiblePrimitive.TriggerProps> = $props();
</script>

<Collapsible.Trigger
  bind:ref
  data-slot="trace-collapsible-trigger"
  class={cn(
    'group/trace-collapsible-trigger state-layer -mx-3 flex w-fit max-w-[calc(100%+1.5rem)] min-w-0 cursor-pointer items-center gap-1 rounded-lg px-3 text-start text-on-surface-variant focus-ring outline-none has-[[data-status=error]]:text-error',
    className,
  )}
  {@attach ripple}
  {...restProps}
>
  {@render children?.()}
  <TraceIcon
    class="transition-transform spring-fast group-aria-expanded/trace-collapsible-trigger:rotate-180"
  >
    <Icon icon={expandIcon} />
  </TraceIcon>
</Collapsible.Trigger>
