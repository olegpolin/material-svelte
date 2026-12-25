<script lang="ts">
	import arrowForwardIcon from '@material-symbols/svg-600/rounded/arrow_forward.svg?raw';
	import { ripple } from '#lib/registry/lib/ripple.js';
	import { cookie9Sided, flower, gem, softBurst } from '#lib/registry/lib/shapes.js';
	import { Icon } from '#lib/components/ui/icon/index.js';

	const panels = [
		{
			title: 'Components',
			href: '/docs/components',
			color: 'bg-primary-container text-on-primary-container',
			shape: cookie9Sided,
			shapeColor: 'bg-primary'
		},
		{
			title: 'Styles',
			href: '/styles',
			color: 'bg-tertiary-container text-on-tertiary-container',
			shape: flower,
			shapeColor: 'bg-tertiary'
		},
		{
			title: 'Blocks',
			href: '/blocks',
			color: 'bg-secondary-container text-on-secondary-container',
			shape: gem,
			shapeColor: 'bg-secondary'
		},
		{
			title: 'Charts',
			href: '/charts',
			color: 'bg-surface-container-highest text-on-surface',
			shape: softBurst,
			shapeColor: 'bg-on-surface-variant'
		}
	];
</script>

<div class="flex min-h-160 flex-1 flex-col gap-2 px-2 lg:flex-row lg:px-4">
	<a
		href="/docs/installation"
		{@attach ripple}
		class="group state-layer flex min-h-96 flex-col justify-between gap-12 overflow-hidden rounded-4xl bg-primary p-8 text-on-primary focus-ring transition-[flex-grow,border-radius] spring-slow active:rounded-2xl lg:grow-2 lg:basis-0 lg:p-12 lg:hover:grow-[2.3]"
	>
		<h1
			class="max-w-xl type-display-md type-emphasized text-balance xl:type-display-lg xl:type-emphasized"
		>
			Material 3 Expressive for Svelte
		</h1>
		<span class="flex items-end justify-between gap-6">
			<span class="max-w-sm type-title-lg">
				Every shadcn-svelte component, in Google's latest design. The code is yours.
			</span>
			<Icon
				icon={arrowForwardIcon}
				class="size-12 transition-[translate] spring-fast group-hover:translate-x-2"
			/>
		</span>
	</a>
	{#each panels as { title, href, color, shape, shapeColor } (href)}
		<a
			{href}
			{@attach ripple}
			class={[
				'group state-layer flex items-center justify-between gap-6 overflow-hidden rounded-3xl p-6 focus-ring transition-[flex-grow,border-radius] spring-slow active:rounded-2xl lg:grow lg:basis-0 lg:flex-col lg:items-start lg:p-6 lg:hover:grow-[1.8] lg:hover:rounded-4xl xl:p-8',
				color
			]}
		>
			<span class="type-headline-sm type-emphasized 2xl:type-headline-md 2xl:type-emphasized">
				{title}
			</span>
			<span
				class={[
					'size-16 shrink-0 transition-[scale,rotate] spring-slow group-hover:scale-110 group-hover:rotate-90 lg:size-28',
					shapeColor
				]}
				style:clip-path={shape}
			></span>
		</a>
	{/each}
</div>
