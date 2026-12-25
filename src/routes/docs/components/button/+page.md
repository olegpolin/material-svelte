---
title: Button
description: Displays a button or a component that looks like a button.
api: https://bits-ui.com/docs/components/button#api-reference
material: https://m3.material.io/components/buttons/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
	import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex flex-wrap items-center gap-2">
	<Button>Button</Button>
	<Button size="icon-sm" aria-label="Add"><Icon icon={addIcon} /></Button>
</div>
```

## Installation

<InstallCommand name="button" />

## Usage

```svelte
<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button variant="tonal">Button</Button>
```

## Variant

Use the `variant` prop to set the emphasis of the button.

```svelte run
<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
	<Button>Filled</Button>
	<Button variant="tonal">Tonal</Button>
	<Button variant="elevated">Elevated</Button>
	<Button variant="outlined">Outlined</Button>
	<Button variant="text">Text</Button>
	<Button variant="error">Error</Button>
</div>
```

## Size

There are five sizes. The default is `sm`.

```svelte run
<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-4">
	<Button size="xs">Extra small</Button>
	<Button size="sm">Small</Button>
	<Button size="md">Medium</Button>
	<Button size="lg">Large</Button>
	<Button size="xl">Extra large</Button>
</div>
```
