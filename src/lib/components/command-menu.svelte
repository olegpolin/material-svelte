<script lang="ts">
	import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
	import { docsNav, mainNav } from '#lib/navigation.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Command from '#lib/components/ui/command/index.js';
	import { Icon } from '#lib/components/ui/icon/index.js';

	let open = $state(false);

	const groups = [
		docsNav[0],
		{ title: 'Pages', items: mainNav.filter(({ href }) => !href.startsWith('/docs')) },
		...docsNav.slice(1)
	];

	function onkeydown(e: KeyboardEvent) {
		const isTyping = (e.target as Element).closest('input, textarea, select, [contenteditable]');
		if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !isTyping)) {
			e.preventDefault();
			open = !open;
		}
	}
</script>

<svelte:window {onkeydown} />

<Button
	variant="tonal"
	class="hidden w-56 justify-start bg-surface-container-highest px-3 text-on-surface-variant sm:flex xl:w-72"
	onclick={() => (open = true)}
>
	<Icon icon={searchIcon} />
	Search
</Button>
<Button
	variant="text"
	size="icon-sm"
	class="sm:hidden"
	aria-label="Search"
	onclick={() => (open = true)}
>
	<Icon icon={searchIcon} />
</Button>

<Command.Dialog bind:open title="Search" description="Search for a page to open.">
	<Command.Input placeholder="Search" />
	<Command.List>
		<Command.Empty>No results found.</Command.Empty>
		{#each groups as group (group.title)}
			<Command.Group heading={group.title}>
				{#each group.items as item (item.href)}
					<Command.LinkItem href={item.href} value={item.title} onSelect={() => (open = false)}>
						{item.title}
					</Command.LinkItem>
				{/each}
			</Command.Group>
		{/each}
	</Command.List>
</Command.Dialog>
