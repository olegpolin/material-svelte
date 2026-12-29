---
title: Spinner
description: An indicator that can be used to show a loading state.
material: https://m3.material.io/components/progress-indicators/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<Spinner class="size-10 text-primary" />
```

This is a small circular progress indicator that takes the color of the text around it. To load a page or a section, use a [Loading Indicator](/docs/components/loading-indicator). When you know how far along a task is, use [Progress](/docs/components/progress).

## Installation

<InstallCommand name="spinner" />

## Usage

```svelte
<script lang="ts">
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<Spinner />
```

## Size

Use a `size-*` class to change the size. The default is 24px.

```svelte run
<script lang="ts">
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex items-center gap-6 text-primary">
  <Spinner class="size-4" />
  <Spinner class="size-5" />
  <Spinner />
  <Spinner class="size-8" />
  <Spinner class="size-12" />
</div>
```

## Button

In a [Button](/docs/components/button), the spinner has the same size as the icon.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';

  let saving = $state(false);

  function save() {
    saving = true;
    setTimeout(() => (saving = false), 3000);
  }
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Button onclick={save} disabled={saving}>
    {#if saving}<Spinner />{/if}
    {saving ? 'Saving' : 'Save'}
  </Button>
  <Button variant="tonal" disabled><Spinner /> Loading</Button>
  <Button variant="outlined" size="icon-sm" disabled aria-label="Loading"><Spinner /></Button>
</div>
```

## Badge

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<Badge variant="tonal"><Spinner /> Syncing</Badge>
```

## Input group

```svelte run
<script lang="ts">
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<InputGroup.Root class="max-w-sm">
  <InputGroup.Input placeholder="Search" aria-label="Search" />
  <InputGroup.Addon align="inline-end">
    <Spinner />
  </InputGroup.Addon>
</InputGroup.Root>
```
