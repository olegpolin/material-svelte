<script lang="ts">
	import calendarIcon from '@material-symbols/svg-600/rounded/calendar_month.svg?raw';
	import calendarFillIcon from '@material-symbols/svg-600/rounded/calendar_month-fill.svg?raw';
	import chatIcon from '@material-symbols/svg-600/rounded/chat_bubble.svg?raw';
	import chatFillIcon from '@material-symbols/svg-600/rounded/chat_bubble-fill.svg?raw';
	import editIcon from '@material-symbols/svg-600/rounded/edit.svg?raw';
	import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
	import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
	import menuIcon from '@material-symbols/svg-600/rounded/menu.svg?raw';
	import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
	import { cookie4Sided, cookie6Sided, circle, square } from '#lib/registry/lib/shapes.js';
	import * as AppBar from '#lib/components/ui/app-bar/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Chip } from '#lib/components/ui/chip/index.js';
	import { Fab } from '#lib/components/ui/fab/index.js';
	import { Icon } from '#lib/components/ui/icon/index.js';
	import * as NavigationBar from '#lib/components/ui/navigation-bar/index.js';

	const messages = [
		{ from: 'Ada', text: 'The new shapes look great', shape: cookie4Sided, color: 'bg-primary' },
		{ from: 'Grace', text: 'Lunch on Thursday?', shape: circle, color: 'bg-tertiary' },
		{ from: 'Linus', text: 'Sent you the photos', shape: cookie6Sided, color: 'bg-secondary' },
		{ from: 'Margaret', text: 'Launch is at nine', shape: square, color: 'bg-primary' }
	];

	const items = [
		{ label: 'Inbox', icon: inboxIcon, activeIcon: inboxFillIcon },
		{ label: 'Chat', icon: chatIcon, activeIcon: chatFillIcon },
		{ label: 'Calendar', icon: calendarIcon, activeIcon: calendarFillIcon }
	];

	let active = $state('Inbox');
	let unread = $state(true);
</script>

<div
	class="mx-auto flex h-168 w-full max-w-88 flex-col overflow-hidden rounded-4xl border-8 border-inverse-surface bg-surface text-on-surface"
>
	<AppBar.Root>
		<AppBar.Leading>
			<Button variant="text" size="icon-sm" aria-label="Menu"><Icon icon={menuIcon} /></Button>
		</AppBar.Leading>
		<AppBar.Content><AppBar.Title aria-level={2}>{active}</AppBar.Title></AppBar.Content>
		<AppBar.Actions>
			<Button variant="text" size="icon-sm" aria-label="Search"><Icon icon={searchIcon} /></Button>
		</AppBar.Actions>
	</AppBar.Root>
	<div class="flex gap-2 px-4 pt-1 pb-4">
		<Chip variant="filter" bind:selected={unread}>Unread</Chip>
		<Chip variant="filter">Starred</Chip>
	</div>
	<ul class="flex flex-1 flex-col gap-0.5 px-2">
		{#each messages as { from, text, shape, color } (from)}
			<li
				class="flex items-center gap-4 rounded-xs bg-surface-container px-4 py-3.5 first:rounded-t-lg last:rounded-b-lg"
			>
				<span class={['size-10 shrink-0', color]} style:clip-path={shape}></span>
				<span class="min-w-0">
					<span class="block type-body-lg">{from}</span>
					<span class="block truncate type-body-md text-on-surface-variant">{text}</span>
				</span>
			</li>
		{/each}
	</ul>
	<Fab class="mr-4 mb-4 self-end" label="Compose"><Icon icon={editIcon} /></Fab>
	<NavigationBar.Root>
		{#each items as { label, ...item } (label)}
			<NavigationBar.Item {...item} isActive={active === label} onclick={() => (active = label)}>
				{label}
			</NavigationBar.Item>
		{/each}
	</NavigationBar.Root>
</div>
