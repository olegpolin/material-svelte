---
title: Empty
description: Use the Empty component to display an empty state.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import photoLibraryIcon from '@material-symbols/svg-600/rounded/photo_library-fill.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Empty.Root>
  <Empty.Header>
    <Empty.Media variant="icon">
      <Icon icon={photoLibraryIcon} />
    </Empty.Media>
    <Empty.Title>No albums yet</Empty.Title>
    <Empty.Description>Albums keep your favorite moments in one place.</Empty.Description>
  </Empty.Header>
  <Empty.Content class="flex-row justify-center">
    <Button>Create album</Button>
    <Button variant="text">Import</Button>
  </Empty.Content>
</Empty.Root>
```

## Installation

<InstallCommand name="empty" />

## Usage

```svelte
<script lang="ts">
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Empty.Root>
  <Empty.Header>
    <Empty.Media variant="icon">
      <Icon icon={inboxIcon} />
    </Empty.Media>
    <Empty.Title>No data</Empty.Title>
    <Empty.Description>No data found</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button>Add data</Button>
  </Empty.Content>
</Empty.Root>
```

## Shape

Set `shape` to one of the shapes in `shapes.js`, and use color roles to match the mood.

```svelte run
<script lang="ts">
  import notificationsIcon from '@material-symbols/svg-600/rounded/notifications-fill.svg?raw';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { flower } from '#lib/registry/lib/shapes.js';
</script>

<Empty.Root>
  <Empty.Header>
    <Empty.Media
      variant="icon"
      shape={flower}
      class="bg-tertiary-container text-on-tertiary-container"
    >
      <Icon icon={notificationsIcon} />
    </Empty.Media>
    <Empty.Title>You're all caught up</Empty.Title>
    <Empty.Description>New notifications show up here.</Empty.Description>
  </Empty.Header>
</Empty.Root>
```

## Outlined

Use the `border` utilities to mark an area, for example one where people can drop files.

```svelte run
<script lang="ts">
  import uploadFileIcon from '@material-symbols/svg-600/rounded/upload_file-fill.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Empty.Root class="border border-dashed border-outline">
  <Empty.Header>
    <Empty.Media variant="icon">
      <Icon icon={uploadFileIcon} />
    </Empty.Media>
    <Empty.Title>Drop files here</Empty.Title>
    <Empty.Description>PDF or images, up to 20 MB each.</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button variant="tonal">Choose files</Button>
  </Empty.Content>
</Empty.Root>
```

## Avatar

Without a `variant`, `Empty.Media` can hold anything, like an [Avatar](/docs/components/avatar).

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
</script>

<Empty.Root>
  <Empty.Header>
    <Empty.Media>
      <Avatar.Root class="size-16">
        <Avatar.Fallback>AS</Avatar.Fallback>
      </Avatar.Root>
    </Empty.Media>
    <Empty.Title>Ana is offline</Empty.Title>
    <Empty.Description>Leave a message, and Ana will see it later.</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button variant="tonal">Leave a message</Button>
  </Empty.Content>
</Empty.Root>
```
