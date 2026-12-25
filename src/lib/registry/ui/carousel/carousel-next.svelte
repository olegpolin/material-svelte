<script lang="ts">
	import { Icon } from '#lib/components/ui/icon/index.js';
	import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
	import { Button, type ButtonProps as Props } from '#lib/components/ui/button/index.js';
	import { cn } from '#lib/utils.js';
	import { getEmblaContext } from './context.js';
	import type { WithoutChildren } from 'bits-ui';

	let {
		ref = $bindable(null),
		class: className,
		variant = 'outlined',
		size = 'icon-sm',
		...restProps
	}: WithoutChildren<Props> = $props();

	const emblaCtx = getEmblaContext('<Carousel.Next/>');
</script>

<Button
	data-slot="carousel-next"
	{variant}
	{size}
	aria-disabled={!emblaCtx.canScrollNext}
	disabled={!emblaCtx.canScrollNext}
	class={cn(
		'absolute touch-manipulation rounded-full',
		emblaCtx.orientation === 'horizontal'
			? 'inset-y-0 -end-12 my-auto'
			: 'start-1/2 -bottom-12 -translate-x-1/2 rotate-90',
		className
	)}
	onclick={emblaCtx.scrollNext}
	onkeydown={emblaCtx.handleKeyDown}
	bind:ref
	{...restProps}
>
	<Icon icon={chevronRightIcon} class="cn-rtl-flip" />
	<span class="sr-only">Next slide</span>
</Button>
