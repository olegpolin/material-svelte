---
title: Dropdown Menu
description: Displays a menu to the user, such as a set of actions or functions, triggered by a button.
doc: https://bits-ui.com/docs/components/dropdown-menu
api: https://bits-ui.com/docs/components/dropdown-menu#api-reference
material: https://m3.material.io/components/menus/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import contentCopyIcon from '@material-symbols/svg-600/rounded/content_copy.svg?raw';
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import editIcon from '@material-symbols/svg-600/rounded/edit.svg?raw';
  import personAddIcon from '@material-symbols/svg-600/rounded/person_add.svg?raw';
  import visibilityIcon from '@material-symbols/svg-600/rounded/visibility.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button {...props}>Open menu</Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content class="w-56">
    <DropdownMenu.Group>
      <DropdownMenu.Item>
        <Icon icon={visibilityIcon} />
        Preview
      </DropdownMenu.Item>
      <DropdownMenu.Item>
        <Icon icon={contentCopyIcon} />
        Duplicate
        <DropdownMenu.Shortcut>⌘D</DropdownMenu.Shortcut>
      </DropdownMenu.Item>
      <DropdownMenu.Item>
        <Icon icon={editIcon} />
        Rename
      </DropdownMenu.Item>
    </DropdownMenu.Group>
    <DropdownMenu.Group>
      <DropdownMenu.Sub>
        <DropdownMenu.SubTrigger>
          <Icon icon={personAddIcon} />
          Share
        </DropdownMenu.SubTrigger>
        <DropdownMenu.SubContent>
          <DropdownMenu.Item>Email</DropdownMenu.Item>
          <DropdownMenu.Item>Message</DropdownMenu.Item>
          <DropdownMenu.Item>Copy link</DropdownMenu.Item>
        </DropdownMenu.SubContent>
      </DropdownMenu.Sub>
      <DropdownMenu.Item>
        <Icon icon={deleteIcon} />
        Delete
      </DropdownMenu.Item>
    </DropdownMenu.Group>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

## Installation

<InstallCommand name="dropdown-menu" />

## Usage

```svelte
<script lang="ts">
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Group>
      <DropdownMenu.Label>My account</DropdownMenu.Label>
      <DropdownMenu.Item>Profile</DropdownMenu.Item>
      <DropdownMenu.Item>Billing</DropdownMenu.Item>
    </DropdownMenu.Group>
    <DropdownMenu.Group>
      <DropdownMenu.Item>Team</DropdownMenu.Item>
      <DropdownMenu.Item>Subscription</DropdownMenu.Item>
    </DropdownMenu.Group>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

## Groups

Groups that follow each other are separated by a gap. Put a `DropdownMenu.Separator` between them to get a divider instead.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
</script>

<div class="flex flex-wrap justify-center gap-2">
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <Button variant="tonal" {...props}>Gap</Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content class="w-48">
      <DropdownMenu.Group>
        <DropdownMenu.Label>My account</DropdownMenu.Label>
        <DropdownMenu.Item>Profile</DropdownMenu.Item>
        <DropdownMenu.Item>Billing</DropdownMenu.Item>
      </DropdownMenu.Group>
      <DropdownMenu.Group>
        <DropdownMenu.Item>Team</DropdownMenu.Item>
        <DropdownMenu.Item disabled>API</DropdownMenu.Item>
      </DropdownMenu.Group>
      <DropdownMenu.Group>
        <DropdownMenu.Item>Log out</DropdownMenu.Item>
      </DropdownMenu.Group>
    </DropdownMenu.Content>
  </DropdownMenu.Root>

  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <Button variant="tonal" {...props}>Divider</Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content class="w-48">
      <DropdownMenu.Group>
        <DropdownMenu.Label>My account</DropdownMenu.Label>
        <DropdownMenu.Item>Profile</DropdownMenu.Item>
        <DropdownMenu.Item>Billing</DropdownMenu.Item>
      </DropdownMenu.Group>
      <DropdownMenu.Separator />
      <DropdownMenu.Group>
        <DropdownMenu.Item>Team</DropdownMenu.Item>
        <DropdownMenu.Item disabled>API</DropdownMenu.Item>
      </DropdownMenu.Group>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</div>
```

## Variant

The `standard` variant uses surface colors. The `vibrant` variant uses tertiary colors for more emphasis. Set it on `DropdownMenu.Content` and on each `DropdownMenu.SubContent`.

```svelte run
<script lang="ts">
  import archiveIcon from '@material-symbols/svg-600/rounded/archive.svg?raw';
  import moreVertIcon from '@material-symbols/svg-600/rounded/more_vert.svg?raw';
  import snoozeIcon from '@material-symbols/svg-600/rounded/snooze.svg?raw';
  import starIcon from '@material-symbols/svg-600/rounded/star.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  let starred = $state(true);
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button variant="tonal" size="icon-sm" aria-label="More" {...props}>
        <Icon icon={moreVertIcon} />
      </Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content variant="vibrant" class="w-48">
    <DropdownMenu.Item>
      <Icon icon={archiveIcon} />
      Archive
    </DropdownMenu.Item>
    <DropdownMenu.Item>
      <Icon icon={snoozeIcon} />
      Snooze
    </DropdownMenu.Item>
    <DropdownMenu.CheckboxItem bind:checked={starred}>Starred</DropdownMenu.CheckboxItem>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

## Submenu

Use `DropdownMenu.Sub` to nest secondary actions.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button variant="tonal" {...props}>Open</Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content class="w-40">
    <DropdownMenu.Item>Team</DropdownMenu.Item>
    <DropdownMenu.Sub>
      <DropdownMenu.SubTrigger>Invite users</DropdownMenu.SubTrigger>
      <DropdownMenu.SubContent>
        <DropdownMenu.Item>Email</DropdownMenu.Item>
        <DropdownMenu.Item>Message</DropdownMenu.Item>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>More options</DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            <DropdownMenu.Item>Calendar</DropdownMenu.Item>
            <DropdownMenu.Item>Chat</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
      </DropdownMenu.SubContent>
    </DropdownMenu.Sub>
    <DropdownMenu.Item>New team</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

## Icons and supporting text

Icons are 20px. A paragraph inside an item becomes its supporting text. Use `DropdownMenu.Shortcut` for trailing text.

```svelte run
<script lang="ts">
  import cloudIcon from '@material-symbols/svg-600/rounded/cloud.svg?raw';
  import downloadIcon from '@material-symbols/svg-600/rounded/download.svg?raw';
  import linkIcon from '@material-symbols/svg-600/rounded/link.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button variant="tonal" {...props}>Save</Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content class="w-64">
    <DropdownMenu.Item>
      <Icon icon={cloudIcon} />
      <div>
        Save to cloud
        <p>Available everywhere</p>
      </div>
      <DropdownMenu.Shortcut>⌘S</DropdownMenu.Shortcut>
    </DropdownMenu.Item>
    <DropdownMenu.Item>
      <Icon icon={downloadIcon} />
      <div>
        Download
        <p>PDF, 2.4 MB</p>
      </div>
    </DropdownMenu.Item>
    <DropdownMenu.Item>
      <Icon icon={linkIcon} />
      Copy link
      <DropdownMenu.Shortcut>⌘L</DropdownMenu.Shortcut>
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

## Checkboxes

Use `DropdownMenu.CheckboxItem` for toggles. A check icon moves in when the item is selected.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';

  let statusBar = $state(true);
  let activityBar = $state(false);
  let panel = $state(false);
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button variant="tonal" {...props}>View</Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content class="w-48">
    <DropdownMenu.Group>
      <DropdownMenu.Label>Appearance</DropdownMenu.Label>
      <DropdownMenu.CheckboxItem bind:checked={statusBar}>Status bar</DropdownMenu.CheckboxItem>
      <DropdownMenu.CheckboxItem bind:checked={activityBar}>Activity bar</DropdownMenu.CheckboxItem>
      <DropdownMenu.CheckboxItem bind:checked={panel}>Panel</DropdownMenu.CheckboxItem>
    </DropdownMenu.Group>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

## Radio group

Use `DropdownMenu.RadioGroup` for exclusive choices.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';

  let position = $state('bottom');
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button variant="tonal" {...props}>Position</Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content class="w-40">
    <DropdownMenu.RadioGroup bind:value={position}>
      <DropdownMenu.RadioItem value="top">Top</DropdownMenu.RadioItem>
      <DropdownMenu.RadioItem value="bottom">Bottom</DropdownMenu.RadioItem>
      <DropdownMenu.RadioItem value="right">Right</DropdownMenu.RadioItem>
    </DropdownMenu.RadioGroup>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

## Error

Use `variant="error"` on an item for irreversible actions.

```svelte run
<script lang="ts">
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import editIcon from '@material-symbols/svg-600/rounded/edit.svg?raw';
  import shareIcon from '@material-symbols/svg-600/rounded/share.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button variant="tonal" {...props}>Actions</Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content class="w-40">
    <DropdownMenu.Group>
      <DropdownMenu.Item>
        <Icon icon={editIcon} />
        Edit
      </DropdownMenu.Item>
      <DropdownMenu.Item>
        <Icon icon={shareIcon} />
        Share
      </DropdownMenu.Item>
    </DropdownMenu.Group>
    <DropdownMenu.Group>
      <DropdownMenu.Item variant="error">
        <Icon icon={deleteIcon} />
        Delete
      </DropdownMenu.Item>
    </DropdownMenu.Group>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```
