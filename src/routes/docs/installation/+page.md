---
title: Installation
description: How to set up your project and add components.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

## Create a project

Create a SvelteKit project with Tailwind CSS. The default answers work for every prompt:

```
npx sv create my-app --add tailwindcss
cd my-app
```

## Initialize shadcn-svelte

Run `init` with the default preset, and accept the defaults:

```
npx shadcn-svelte@latest init --preset b0
```

## Add the theme

The theme has the colors, type, shapes, elevation and motion that every component uses. It takes the place of the theme that `init` created:

<InstallCommand name="theme" />

You can now remove the import of the Inter font from `src/routes/layout.css`.

## Add components

Add components using their registry URL. For example, to add the button:

<InstallCommand name="button" />

The command for each component is on its docs page. The npm packages and other components it needs are installed too. If the CLI asks to overwrite a component that you have changed, answer No.

You can then import the button like this:

```svelte
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button>Click me</Button>
```

The examples in the docs also use other components, which you add in the same way. Most of them use [Icon](/docs/components/icon).
