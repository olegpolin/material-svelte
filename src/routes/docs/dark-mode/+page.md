---
title: Dark Mode
description: Adding dark mode to your site.
---

Every color role has a light and a dark value, so components need no changes. You only have to set the `dark` class on the page.

## Install mode-watcher

```
npm install mode-watcher
```

## Add the ModeWatcher component

Add it to your root layout, next to what is already there. It follows the system setting until the user picks a mode:

```svelte title="src/routes/+layout.svelte"
<script lang="ts">
  import './layout.css';
  import { ModeWatcher } from 'mode-watcher';

  let { children } = $props();
</script>

<ModeWatcher />
{@render children()}
```

## Add a mode toggle

This uses the [Button](/docs/components/button) and [Icon](/docs/components/icon) components:

```svelte run
<script lang="ts">
  import darkModeIcon from '@material-symbols/svg-600/rounded/dark_mode.svg?raw';
  import lightModeIcon from '@material-symbols/svg-600/rounded/light_mode.svg?raw';
  import { toggleMode } from 'mode-watcher';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Button onclick={toggleMode} variant="tonal" size="icon-sm" aria-label="Toggle dark mode">
  <Icon icon={darkModeIcon} class="dark:hidden" />
  <Icon icon={lightModeIcon} class="hidden dark:block" />
</Button>
```
