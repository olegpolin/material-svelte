---
title: App Bar
description: Shows the title and the main actions at the top of a page.
material: https://m3.material.io/components/app-bars/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import arrowBackIcon from '@material-symbols/svg-600/rounded/arrow_back.svg?raw';
  import calendarIcon from '@material-symbols/svg-600/rounded/calendar_month.svg?raw';
  import attachIcon from '@material-symbols/svg-600/rounded/attach_file.svg?raw';
  import moreVertIcon from '@material-symbols/svg-600/rounded/more_vert.svg?raw';
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="no-scrollbar h-80 w-full max-w-md overflow-y-auto rounded-2xl bg-surface">
  <AppBar.Root>
    <AppBar.Leading>
      <Button variant="text" size="icon-sm" aria-label="Back"><Icon icon={arrowBackIcon} /></Button>
    </AppBar.Leading>
    <AppBar.Content>
      <AppBar.Title>Inbox</AppBar.Title>
    </AppBar.Content>
    <AppBar.Actions>
      <Button variant="text" size="icon-sm" aria-label="Attach"><Icon icon={attachIcon} /></Button>
      <Button variant="text" size="icon-sm" aria-label="Schedule">
        <Icon icon={calendarIcon} />
      </Button>
      <Button variant="text" size="icon-sm" aria-label="More"><Icon icon={moreVertIcon} /></Button>
    </AppBar.Actions>
  </AppBar.Root>
  <div class="flex flex-col gap-2 p-4">
    {#each { length: 10 }, index (index)}
      <div class="h-16 rounded-lg bg-surface-container-low"></div>
    {/each}
  </div>
</div>
```

## Installation

<InstallCommand name="app-bar" />

## Usage

```svelte
<script lang="ts">
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
</script>

<AppBar.Root>
  <AppBar.Leading />
  <AppBar.Content>
    <AppBar.Title>Inbox</AppBar.Title>
    <AppBar.Subtitle>3 unread</AppBar.Subtitle>
  </AppBar.Content>
  <AppBar.Actions />
</AppBar.Root>
```

The bar sticks to the top of the page or of the nearest scroll container, and changes color when content scrolls under it. The scroll effects are CSS [scroll-driven animations](https://developer.mozilla.org/docs/Web/CSS/CSS_scroll-driven_animations). In browsers without them, medium and large bars scroll away with the page.

## Medium

Use `size="medium"` for a larger title. The bar collapses to a small bar on scroll.

```svelte run
<script lang="ts">
  import arrowBackIcon from '@material-symbols/svg-600/rounded/arrow_back.svg?raw';
  import attachIcon from '@material-symbols/svg-600/rounded/attach_file.svg?raw';
  import moreVertIcon from '@material-symbols/svg-600/rounded/more_vert.svg?raw';
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="no-scrollbar h-80 w-full max-w-md overflow-y-auto rounded-2xl bg-surface">
  <AppBar.Root size="medium">
    <AppBar.Leading>
      <Button variant="text" size="icon-sm" aria-label="Back"><Icon icon={arrowBackIcon} /></Button>
    </AppBar.Leading>
    <AppBar.Content>
      <AppBar.Title>Weekend in Lisbon</AppBar.Title>
    </AppBar.Content>
    <AppBar.Actions>
      <Button variant="text" size="icon-sm" aria-label="Attach"><Icon icon={attachIcon} /></Button>
      <Button variant="text" size="icon-sm" aria-label="More"><Icon icon={moreVertIcon} /></Button>
    </AppBar.Actions>
  </AppBar.Root>
  <div class="flex flex-col gap-2 p-4">
    {#each { length: 10 }, index (index)}
      <div class="h-16 rounded-lg bg-surface-container-low"></div>
    {/each}
  </div>
</div>
```

## Large

Use `size="large"` to emphasize the title of a page.

```svelte run
<script lang="ts">
  import arrowBackIcon from '@material-symbols/svg-600/rounded/arrow_back.svg?raw';
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import moreVertIcon from '@material-symbols/svg-600/rounded/more_vert.svg?raw';
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="no-scrollbar h-80 w-full max-w-md overflow-y-auto rounded-2xl bg-surface">
  <AppBar.Root size="large">
    <AppBar.Leading>
      <Button variant="text" size="icon-sm" aria-label="Back"><Icon icon={arrowBackIcon} /></Button>
    </AppBar.Leading>
    <AppBar.Content>
      <AppBar.Title>Collections</AppBar.Title>
      <AppBar.Subtitle>24 albums</AppBar.Subtitle>
    </AppBar.Content>
    <AppBar.Actions>
      <Button variant="text" size="icon-sm" aria-label="Search"><Icon icon={searchIcon} /></Button>
      <Button variant="text" size="icon-sm" aria-label="More"><Icon icon={moreVertIcon} /></Button>
    </AppBar.Actions>
  </AppBar.Root>
  <div class="flex flex-col gap-2 p-4">
    {#each { length: 10 }, index (index)}
      <div class="h-16 rounded-lg bg-surface-container-low"></div>
    {/each}
  </div>
</div>
```

## Centered

Use `centered` to center the title and the subtitle. It works with every size.

```svelte run
<script lang="ts">
  import arrowBackIcon from '@material-symbols/svg-600/rounded/arrow_back.svg?raw';
  import favoriteIcon from '@material-symbols/svg-600/rounded/favorite.svg?raw';
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex w-full max-w-md flex-col gap-6">
  <AppBar.Root centered>
    <AppBar.Leading>
      <Button variant="text" size="icon-sm" aria-label="Back"><Icon icon={arrowBackIcon} /></Button>
    </AppBar.Leading>
    <AppBar.Content>
      <AppBar.Title>Now playing</AppBar.Title>
    </AppBar.Content>
    <AppBar.Actions>
      <Button variant="text" size="icon-sm" aria-label="Favorite">
        <Icon icon={favoriteIcon} />
      </Button>
    </AppBar.Actions>
  </AppBar.Root>
  <AppBar.Root size="medium" centered>
    <AppBar.Leading>
      <Button variant="text" size="icon-sm" aria-label="Back"><Icon icon={arrowBackIcon} /></Button>
    </AppBar.Leading>
    <AppBar.Content>
      <AppBar.Title>Title</AppBar.Title>
      <AppBar.Subtitle>Subtitle</AppBar.Subtitle>
    </AppBar.Content>
    <AppBar.Actions>
      <Button variant="text" size="icon-sm" aria-label="Favorite">
        <Icon icon={favoriteIcon} />
      </Button>
    </AppBar.Actions>
  </AppBar.Root>
</div>
```

## Search

Use `AppBar.Search` in place of the content. Its children go to the end of the field.

```svelte run
<script lang="ts">
  import menuIcon from '@material-symbols/svg-600/rounded/menu.svg?raw';
  import micIcon from '@material-symbols/svg-600/rounded/mic.svg?raw';
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="no-scrollbar h-80 w-full max-w-md overflow-y-auto rounded-2xl bg-surface">
  <AppBar.Root>
    <AppBar.Leading>
      <Button variant="text" size="icon-sm" aria-label="Menu"><Icon icon={menuIcon} /></Button>
    </AppBar.Leading>
    <AppBar.Search placeholder="Search messages">
      <Button variant="text" size="icon-sm" aria-label="Search by voice">
        <Icon icon={micIcon} />
      </Button>
    </AppBar.Search>
    <AppBar.Actions>
      <Avatar.Root class="size-8">
        <Avatar.Image src="https://github.com/shadcn.png" alt="" />
        <Avatar.Fallback>CN</Avatar.Fallback>
      </Avatar.Root>
    </AppBar.Actions>
  </AppBar.Root>
  <div class="flex flex-col gap-2 p-4">
    {#each { length: 10 }, index (index)}
      <div class="h-16 rounded-lg bg-surface-container-low"></div>
    {/each}
  </div>
</div>
```
