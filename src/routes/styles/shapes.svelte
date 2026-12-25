<script lang="ts">
	const corners = {
		'rounded-xs': '4',
		'rounded-sm': '8',
		'rounded-md': '12',
		'rounded-lg': '16',
		'rounded-xl': '20',
		'rounded-2xl': '28',
		'rounded-3xl': '32',
		'rounded-4xl': '48'
	};
</script>

<div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
	{#each Object.entries(corners) as [corner, size] (corner)}
		<div
			class={[
				'flex h-32 flex-col justify-center gap-1 bg-secondary-container px-6 text-on-secondary-container',
				corner
			]}
		>
			<span class="type-title-lg">{size}</span>
			<code class="font-mono type-label-md">{corner}</code>
		</div>
	{/each}
</div>
