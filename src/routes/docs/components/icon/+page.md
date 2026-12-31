---
title: Icon
description: Renders a Material Symbol or any other SVG file.
doc: https://fonts.google.com/icons
material: https://m3.material.io/styles/icons/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import homeIcon from '@material-symbols/svg-600/rounded/home.svg?raw';
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import favoriteIcon from '@material-symbols/svg-600/rounded/favorite.svg?raw';
  import settingsIcon from '@material-symbols/svg-600/rounded/settings.svg?raw';
  import accountIcon from '@material-symbols/svg-600/rounded/account_circle.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex gap-6 text-on-surface-variant">
  <Icon icon={homeIcon} />
  <Icon icon={searchIcon} />
  <Icon icon={favoriteIcon} />
  <Icon icon={settingsIcon} />
  <Icon icon={accountIcon} />
</div>
```

## Installation

<InstallCommand name="icon" />

Also add the icons:

```
npm install -D @material-symbols/svg-600
```

## Usage

```svelte
<script lang="ts">
  import homeIcon from '@material-symbols/svg-600/rounded/home.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Icon icon={homeIcon} />
```

## Material Symbols

Icons come from the [`@material-symbols/svg-600`](https://www.npmjs.com/package/@material-symbols/svg-600) package. Find a name on [Google Fonts](https://fonts.google.com/icons), then import its file with `?raw`. Only the icons you import end up in your app.

The `rounded` style matches Google Sans Flex. Weight 600 gives the strokes the 2px width of the Material icons at 24px.

## Size

Icons are 24px by default. Use a `size-*` class to change that. Components such as `Button` size their icons themselves.

```svelte run
<script lang="ts">
  import starIcon from '@material-symbols/svg-600/rounded/star.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex items-center gap-6">
  <Icon icon={starIcon} class="size-5" />
  <Icon icon={starIcon} />
  <Icon icon={starIcon} class="size-10" />
  <Icon icon={starIcon} class="size-12" />
</div>
```

## Color

Icons use the current text color.

```svelte run
<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import infoIcon from '@material-symbols/svg-600/rounded/info.svg?raw';
  import errorIcon from '@material-symbols/svg-600/rounded/error.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex gap-6">
  <Icon icon={checkIcon} class="text-primary" />
  <Icon icon={infoIcon} class="text-tertiary" />
  <Icon icon={errorIcon} class="text-error" />
</div>
```

## Filled

Every icon has a filled version that ends in `-fill`. Use it for the selected state.

```svelte run
<script lang="ts">
  import bookmarkIcon from '@material-symbols/svg-600/rounded/bookmark.svg?raw';
  import bookmarkFillIcon from '@material-symbols/svg-600/rounded/bookmark-fill.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Toggle } from '#lib/components/ui/toggle/index.js';

  let saved = $state(true);
</script>

<Toggle variant="tonal" size="icon-md" bind:pressed={saved} aria-label="Save">
  <Icon icon={saved ? bookmarkFillIcon : bookmarkIcon} />
</Toggle>
```

## Accessibility

Icons are hidden from assistive technology. Give a control with only an icon an `aria-label`, as in the example above.

## Other icons

The `icon` prop takes the source of any SVG file, so your own icons work too.

```svelte
<script lang="ts">
  import { Icon } from '#lib/components/ui/icon/index.js';
  import logo from './logo.svg?raw';
</script>

<Icon icon={logo} />
```
