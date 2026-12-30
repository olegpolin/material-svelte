---
title: Badge
description: Displays a badge or a component that looks like a badge.
material: https://m3.material.io/components/badges/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-3">
  <Badge role="img" aria-label="New messages" />
  <Badge>3</Badge>
  <Badge>999+</Badge>
  <Badge variant="filled">Filled</Badge>
  <Badge variant="tonal">Tonal</Badge>
  <Badge variant="outlined">Outlined</Badge>
</div>
```

## Installation

<InstallCommand name="badge" />

## Usage

```svelte
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<Badge>3</Badge>
```

## Notification

The default badge is for counts and notifications. Without content, it is a dot. To place it on an icon, use the offsets in this example. The [navigation bar](/docs/components/navigation-bar) and [navigation rail](/docs/components/navigation-rail) have a `badge` prop that does this for you.

```svelte run
<script lang="ts">
  import mailIcon from '@material-symbols/svg-600/rounded/mail.svg?raw';
  import notificationsIcon from '@material-symbols/svg-600/rounded/notifications.svg?raw';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex gap-4">
  <Button variant="text" size="icon-sm" aria-label="Notifications, new">
    <span class="relative">
      <Icon icon={notificationsIcon} />
      <Badge class="absolute start-4.5 top-0" />
    </span>
  </Button>
  <Button variant="text" size="icon-sm" aria-label="Mail, 12 unread">
    <span class="relative">
      <Icon icon={mailIcon} />
      <Badge class="absolute start-3 bottom-2.5">12</Badge>
    </span>
  </Button>
</div>
```

## Status

The `filled`, `tonal` and `outlined` variants are larger, so that they can label the status of something.

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Badge variant="filled">New</Badge>
  <Badge variant="tonal">In progress</Badge>
  <Badge variant="outlined">Draft</Badge>
  <Badge size="md">Failed</Badge>
</div>
```

## Size

Every variant is available as `sm`, 16 pixels tall, and `md`, 24 pixels tall.

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Badge variant="tonal" size="sm">Small</Badge>
  <Badge variant="tonal" size="md">Medium</Badge>
</div>
```

## With icon

Use `data-icon="inline-start"` or `data-icon="inline-end"` on the icon to adjust the space around it.

```svelte run
<script lang="ts">
  import bookmarkIcon from '@material-symbols/svg-600/rounded/bookmark.svg?raw';
  import verifiedIcon from '@material-symbols/svg-600/rounded/verified-fill.svg?raw';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Badge variant="tonal"><Icon icon={verifiedIcon} data-icon="inline-start" /> Verified</Badge>
  <Badge variant="outlined">Bookmark <Icon icon={bookmarkIcon} data-icon="inline-end" /></Badge>
</div>
```

## With spinner

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<Badge variant="tonal"><Spinner data-icon="inline-start" /> Generating</Badge>
```

## Link

Pass an `href` to render the badge as a link.

```svelte run
<script lang="ts">
  import arrowOutwardIcon from '@material-symbols/svg-600/rounded/arrow_outward.svg?raw';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Badge variant="filled" href="/docs/components">
  Open link <Icon icon={arrowOutwardIcon} data-icon="inline-end" />
</Badge>
```

## Custom colors

Use any pair of color roles.

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Badge variant="tonal" class="bg-primary-container text-on-primary-container">Primary</Badge>
  <Badge variant="tonal" class="bg-tertiary-container text-on-tertiary-container">Tertiary</Badge>
  <Badge variant="tonal" class="bg-error-container text-on-error-container">Error</Badge>
</div>
```
