<script lang="ts">
	let { class: className }: { class?: string } = $props();
</script>

<svg viewBox="0 0 24 24" aria-hidden="true" class={['size-7', className]}>
	<circle cx="12" cy="12" r="12" class="fill-primary-container" />
	<path d="M0 12A12 12 0 0 1 24 12Z" class="fill-primary" />
	<path d="M12 24 4.5 12h15Z" class="fill-tertiary" />
</svg>
