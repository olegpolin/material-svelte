<script lang="ts">
	import { Icon } from '#lib/components/ui/icon/index.js';
	import chevronLeftIcon from '@material-symbols/svg-600/rounded/chevron_left.svg?raw';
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

	const emblaCtx = getEmblaContext('<Carousel.Previous/>');
</script>

<Button
	data-slot="carousel-previous"
	{variant}
	{size}
	aria-disabled={!emblaCtx.canScrollPrev}
	disabled={!emblaCtx.canScrollPrev}
	class={cn(
		'absolute touch-manipulation rounded-full',
		emblaCtx.orientation === 'horizontal'
			? 'inset-y-0 -start-12 my-auto'
			: 'start-1/2 -top-12 -translate-x-1/2 rotate-90',
		className
	)}
	onclick={emblaCtx.scrollPrev}
	onkeydown={emblaCtx.handleKeyDown}
	{...restProps}
	bind:ref
>
	<Icon icon={chevronLeftIcon} class="cn-rtl-flip" />
	<span class="sr-only">Previous slide</span>
</Button>
