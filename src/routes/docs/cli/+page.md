---
title: CLI
description: Use the shadcn-svelte CLI to add components to your project.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

## init

Set up a project. This installs dependencies, adds the `cn` util and creates the CSS variables:

```
npx shadcn-svelte@latest init --preset b0
```

## add

Add a component from a registry URL:

<InstallCommand name="button" />

If the component needs one that you already have, the CLI asks whether to overwrite it. Answer No to keep your changes.

A name without a URL, such as `add badge`, installs the original from shadcn-svelte. Originals share folder names with the components here and use other variant names, so do not mix the two versions of a component.

Run it again with `--overwrite` to get the latest version. This replaces your changes to the component.

See the [shadcn-svelte CLI docs](https://shadcn-svelte.com/docs/cli) for all commands and options.
