<script lang="ts">
  import chevronLeftIcon from '@material-symbols/svg-600/rounded/chevron_left.svg?raw';
  import { Pagination as PaginationPrimitive } from 'bits-ui';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: PaginationPrimitive.PrevButtonProps = $props();
</script>

<PaginationPrimitive.PrevButton
  bind:ref
  aria-label="Go to previous page"
  class={cn(
    buttonVariants({ variant: 'text', size: 'sm' }),
    'max-sm:w-10 max-sm:px-0 sm:ps-3 sm:pe-4',
    className,
  )}
  {@attach ripple}
  {...restProps}
>
  <Icon icon={chevronLeftIcon} data-icon="inline-start" class="rtl:-scale-x-100" />
  <span class="hidden sm:block">Previous</span>
</PaginationPrimitive.PrevButton>
