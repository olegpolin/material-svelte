<script lang="ts" module>
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { type VariantProps, tv } from 'tailwind-variants';
	import { cn, type WithElementRef } from '#lib/utils.js';

	export const buttonVariants = tv({
		base: "group/button state-layer focus-ring touch-target inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap transition-[border-radius,box-shadow,background-color,color] effects outline-none select-none disabled:cursor-default disabled:shadow-none aria-disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-(--icon-size)",
		variants: {
			variant: {
				filled: 'bg-primary text-on-primary hover:shadow-xs',
				tonal: 'bg-secondary-container text-on-secondary-container hover:shadow-xs',
				elevated: 'bg-surface-container-low text-primary shadow-xs hover:shadow-sm',
				outlined: 'border border-outline-variant text-on-surface-variant',
				text: 'text-primary',
				error: 'bg-error text-on-error hover:shadow-xs'
			},
			size: {
				xs: 'h-8 gap-1 px-3 type-label-lg [--icon-size:20px] active:rounded-sm',
				sm: 'h-10 gap-2 px-4 type-label-lg [--icon-size:20px] active:rounded-sm',
				md: 'h-14 gap-2 px-6 type-title-md [--icon-size:24px] active:rounded-md',
				lg: 'h-24 gap-3 px-12 type-headline-sm [--icon-size:32px] active:rounded-lg',
				xl: 'h-34 gap-4 px-16 type-headline-lg [--icon-size:40px] active:rounded-lg',
				'icon-xs': 'size-8 [--icon-size:20px] active:rounded-sm',
				'icon-sm': 'size-10 [--icon-size:24px] active:rounded-sm',
				'icon-md': 'size-14 [--icon-size:24px] active:rounded-md',
				'icon-lg': 'size-24 [--icon-size:32px] active:rounded-lg',
				'icon-xl': 'size-34 [--icon-size:40px] active:rounded-lg'
			},
			// Round corners are half the height instead of `rounded-full`, so that they can morph.
			shape: { round: '', square: '' }
		},
		compoundVariants: [
			{ size: ['xs', 'icon-xs'], shape: 'round', class: 'rounded-lg' },
			{ size: ['sm', 'icon-sm'], shape: 'round', class: 'rounded-xl' },
			{ size: ['md', 'icon-md'], shape: 'round', class: 'rounded-2xl' },
			{ size: ['lg', 'icon-lg'], shape: 'round', class: 'rounded-4xl' },
			{ size: ['xl', 'icon-xl'], shape: 'round', class: 'rounded-[68px]' },
			{ size: ['xs', 'sm', 'icon-xs', 'icon-sm'], shape: 'square', class: 'rounded-md' },
			{ size: ['md', 'icon-md'], shape: 'square', class: 'rounded-lg' },
			{ size: ['lg', 'xl', 'icon-lg', 'icon-xl'], shape: 'square', class: 'rounded-2xl' },
			{ size: ['lg', 'icon-lg'], variant: 'outlined', class: 'border-2' },
			{ size: ['xl', 'icon-xl'], variant: 'outlined', class: 'border-3' },
			{
				size: ['icon-xs', 'icon-sm', 'icon-md', 'icon-lg', 'icon-xl'],
				variant: 'text',
				class: 'text-on-surface-variant'
			},
			{
				variant: ['filled', 'tonal', 'elevated', 'error'],
				class: 'disabled:bg-on-surface/10 aria-disabled:bg-on-surface/10'
			},
			{ class: 'disabled:text-on-surface/38 aria-disabled:text-on-surface/38' }
		],
		defaultVariants: {
			variant: 'filled',
			size: 'sm',
			shape: 'round'
		}
	});

	export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
	export type ButtonSize = VariantProps<typeof buttonVariants>['size'];
	export type ButtonShape = VariantProps<typeof buttonVariants>['shape'];

	export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
		WithElementRef<HTMLAnchorAttributes> & {
			variant?: ButtonVariant;
			size?: ButtonSize;
			shape?: ButtonShape;
		};
</script>

<script lang="ts">
	import { ripple } from '#lib/registry/lib/ripple.js';

	let {
		class: className,
		variant = 'filled',
		size = 'sm',
		shape = 'round',
		ref = $bindable(null),
		href = undefined,
		type = 'button',
		disabled,
		children,
		...restProps
	}: ButtonProps = $props();
</script>

{#if href}
	<a
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size, shape }), className)}
		href={disabled ? undefined : href}
		aria-disabled={disabled}
		role={disabled ? 'link' : undefined}
		tabindex={disabled ? -1 : undefined}
		{@attach ripple}
		{...restProps}
	>
		{@render children?.()}
	</a>
{:else}
	<button
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size, shape }), className)}
		{type}
		{disabled}
		{@attach ripple}
		{...restProps}
	>
		{@render children?.()}
	</button>
{/if}
