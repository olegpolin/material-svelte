<script lang="ts">
	import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
	import contentCopyIcon from '@material-symbols/svg-600/rounded/content_copy.svg?raw';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Icon } from '#lib/components/ui/icon/index.js';

	let { text }: { text: string } = $props();

	let copied = $state(false);

	async function copy() {
		await navigator.clipboard.writeText(text);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<Button
	variant="text"
	size="icon-xs"
	class="absolute top-2 right-2 bg-surface-container"
	aria-label={copied ? 'Copied' : 'Copy'}
	onclick={copy}
>
	<Icon icon={copied ? checkIcon : contentCopyIcon} />
</Button>
