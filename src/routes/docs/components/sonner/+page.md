---
title: Sonner
description: An opinionated toast component for Svelte.
doc: https://github.com/wobsoriano/svelte-sonner
material: https://m3.material.io/components/snackbar/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button
  variant="tonal"
  onclick={() =>
    toast('Conversation archived', {
      action: { label: 'Undo', onClick: () => toast('Conversation restored') },
    })
  }
>
  Archive
</Button>
```

Toasts follow the snackbar guidelines, so only one shows at a time. It is built on [Svelte Sonner](https://github.com/wobsoriano/svelte-sonner).

## Installation

<InstallCommand name="sonner" />

Add the `Toaster` component once to your root layout, next to what is already there.

```svelte title="src/routes/+layout.svelte"
<script lang="ts">
  import './layout.css';
  import { Toaster } from '#lib/components/ui/sonner/index.js';

  let { children } = $props();
</script>

<Toaster />
{@render children()}
```

## Usage

```svelte
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button onclick={() => toast('Email sent')}>Send</Button>
```

## Types

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';

  const upload = () => new Promise((resolve) => setTimeout(resolve, 2000));
</script>

<div class="flex flex-wrap justify-center gap-2">
  <Button variant="outlined" onclick={() => toast('Link copied')}>Default</Button>
  <Button variant="outlined" onclick={() => toast.success('Event created')}>Success</Button>
  <Button variant="outlined" onclick={() => toast.info('A new version is available')}>Info</Button>
  <Button variant="outlined" onclick={() => toast.warning('Storage is almost full')}>
    Warning
  </Button>
  <Button variant="outlined" onclick={() => toast.error("Couldn't send the message")}>Error</Button>
  <Button
    variant="outlined"
    onclick={() =>
      toast.promise(upload, {
        loading: 'Uploading photo',
        success: 'Photo uploaded',
        error: "Couldn't upload the photo",
      })
    }
  >
    Promise
  </Button>
</div>
```

## Description

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button
  variant="tonal"
  onclick={() => toast('Event created', { description: 'Sunday, December 3 at 9:00' })}
>
  Create event
</Button>
```

## Close button

Set `closeButton` on a toast, or on the `Toaster` for all of them. Use it for toasts that stay on the screen.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button
  variant="tonal"
  onclick={() =>
    toast("You're offline", {
      duration: Infinity,
      closeButton: true,
      action: { label: 'Retry', onClick: () => toast('Back online') },
    })
  }
>
  Go offline
</Button>
```

## Position

Use the `position` prop on the `Toaster` or on a toast. The default is `bottom-center`.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import { Button } from '#lib/components/ui/button/index.js';

  const positions = [
    'top-left',
    'top-center',
    'top-right',
    'bottom-left',
    'bottom-center',
    'bottom-right',
  ] as const;
</script>

<div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
  {#each positions as position (position)}
    <Button
      variant="outlined"
      class="capitalize"
      onclick={() => toast('Settings saved', { position })}
    >
      {position.replace('-', ' ')}
    </Button>
  {/each}
</div>
```

## Offset

Use `offset` and `mobileOffset` to keep toasts above a navigation bar or a [FAB](/docs/components/fab).

```svelte
<Toaster mobileOffset={{ bottom: 88 }} />
```
