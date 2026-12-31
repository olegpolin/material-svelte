---
title: Toolbar
description: Shows frequently used actions for the current page.
material: https://m3.material.io/components/toolbars/overview
doc: https://bits-ui.com/docs/components/toolbar
api: https://bits-ui.com/docs/components/toolbar#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import addPhotoIcon from '@material-symbols/svg-600/rounded/image.svg?raw';
  import boldIcon from '@material-symbols/svg-600/rounded/format_bold.svg?raw';
  import italicIcon from '@material-symbols/svg-600/rounded/format_italic.svg?raw';
  import underlinedIcon from '@material-symbols/svg-600/rounded/format_underlined.svg?raw';
  import paletteIcon from '@material-symbols/svg-600/rounded/palette.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Toolbar from '#lib/components/ui/toolbar/index.js';

  let formats = $state(['bold']);
</script>

<Toolbar.Root aria-label="Text formatting">
  <Toolbar.Group type="multiple" bind:value={formats}>
    <Toolbar.GroupItem value="bold" aria-label="Bold"><Icon icon={boldIcon} /></Toolbar.GroupItem>
    <Toolbar.GroupItem value="italic" aria-label="Italic">
      <Icon icon={italicIcon} />
    </Toolbar.GroupItem>
    <Toolbar.GroupItem value="underline" aria-label="Underline">
      <Icon icon={underlinedIcon} />
    </Toolbar.GroupItem>
  </Toolbar.Group>
  <Toolbar.Button aria-label="Text color"><Icon icon={paletteIcon} /></Toolbar.Button>
  <Toolbar.Button aria-label="Add image"><Icon icon={addPhotoIcon} /></Toolbar.Button>
</Toolbar.Root>
```

## Installation

<InstallCommand name="toolbar" />

## Usage

```svelte
<script lang="ts">
  import undoIcon from '@material-symbols/svg-600/rounded/undo.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Toolbar from '#lib/components/ui/toolbar/index.js';
</script>

<Toolbar.Root aria-label="Editing" class="fixed inset-x-0 bottom-4 mx-auto">
  <Toolbar.Button aria-label="Undo"><Icon icon={undoIcon} /></Toolbar.Button>
</Toolbar.Root>
```

`Toolbar.Button` takes the same props as [Button](/docs/components/button). Use `Toolbar.Group` with `Toolbar.GroupItem` for actions that can be turned on and off. The arrow keys move between the items.

## Color

Use `color="vibrant"` to give the toolbar more emphasis, for example while something is being edited.

```svelte run
<script lang="ts">
  import alignCenterIcon from '@material-symbols/svg-600/rounded/format_align_center.svg?raw';
  import alignLeftIcon from '@material-symbols/svg-600/rounded/format_align_left.svg?raw';
  import alignRightIcon from '@material-symbols/svg-600/rounded/format_align_right.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Toolbar from '#lib/components/ui/toolbar/index.js';

  const alignments = { left: alignLeftIcon, center: alignCenterIcon, right: alignRightIcon };
</script>

<div class="flex flex-wrap justify-center gap-6">
  {#each ['standard', 'vibrant'] as const as color (color)}
    <Toolbar.Root {color} aria-label="Alignment">
      <Toolbar.Group type="single" value="left">
        {#each Object.entries(alignments) as [value, icon] (value)}
          <Toolbar.GroupItem {value} aria-label="Align {value}"><Icon {icon} /></Toolbar.GroupItem>
        {/each}
      </Toolbar.Group>
    </Toolbar.Root>
  {/each}
</div>
```

## With FAB

Put a [FAB](/docs/components/fab) next to a floating toolbar for the main action.

```svelte run
<script lang="ts">
  import archiveIcon from '@material-symbols/svg-600/rounded/archive.svg?raw';
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import mailIcon from '@material-symbols/svg-600/rounded/mark_email_unread.svg?raw';
  import replyIcon from '@material-symbols/svg-600/rounded/reply.svg?raw';
  import snoozeIcon from '@material-symbols/svg-600/rounded/snooze.svg?raw';
  import { Fab } from '#lib/components/ui/fab/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Toolbar from '#lib/components/ui/toolbar/index.js';
</script>

<div class="flex items-center gap-2">
  <Toolbar.Root color="vibrant" aria-label="Message">
    <Toolbar.Button aria-label="Archive"><Icon icon={archiveIcon} /></Toolbar.Button>
    <Toolbar.Button aria-label="Delete"><Icon icon={deleteIcon} /></Toolbar.Button>
    <Toolbar.Button aria-label="Mark as unread"><Icon icon={mailIcon} /></Toolbar.Button>
    <Toolbar.Button aria-label="Snooze"><Icon icon={snoozeIcon} /></Toolbar.Button>
  </Toolbar.Root>
  <Fab variant="tertiary-container" aria-label="Reply"><Icon icon={replyIcon} /></Fab>
</div>
```

## Vertical

Use `orientation="vertical"` on larger screens.

```svelte run
<script lang="ts">
  import drawIcon from '@material-symbols/svg-600/rounded/draw.svg?raw';
  import inkEraserIcon from '@material-symbols/svg-600/rounded/ink_eraser.svg?raw';
  import inkHighlighterIcon from '@material-symbols/svg-600/rounded/ink_highlighter.svg?raw';
  import redoIcon from '@material-symbols/svg-600/rounded/redo.svg?raw';
  import undoIcon from '@material-symbols/svg-600/rounded/undo.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Toolbar from '#lib/components/ui/toolbar/index.js';
</script>

<Toolbar.Root orientation="vertical" aria-label="Drawing">
  <Toolbar.Group type="single" value="pen">
    <Toolbar.GroupItem value="pen" aria-label="Pen"><Icon icon={drawIcon} /></Toolbar.GroupItem>
    <Toolbar.GroupItem value="highlighter" aria-label="Highlighter">
      <Icon icon={inkHighlighterIcon} />
    </Toolbar.GroupItem>
    <Toolbar.GroupItem value="eraser" aria-label="Eraser">
      <Icon icon={inkEraserIcon} />
    </Toolbar.GroupItem>
  </Toolbar.Group>
  <Toolbar.Button aria-label="Undo"><Icon icon={undoIcon} /></Toolbar.Button>
  <Toolbar.Button aria-label="Redo" disabled><Icon icon={redoIcon} /></Toolbar.Button>
</Toolbar.Root>
```

## Collapse

Wrap items in `Toolbar.Collapse` to hide them until they are needed. Set `tabindex={0}` on the button that shows them, so that the Tab key always reaches it.

```svelte run
<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import cropIcon from '@material-symbols/svg-600/rounded/crop.svg?raw';
  import editIcon from '@material-symbols/svg-600/rounded/edit.svg?raw';
  import rotateIcon from '@material-symbols/svg-600/rounded/crop_rotate.svg?raw';
  import tuneIcon from '@material-symbols/svg-600/rounded/tune.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Toolbar from '#lib/components/ui/toolbar/index.js';

  let open = $state(false);
</script>

<Toolbar.Root aria-label="Photo">
  <Toolbar.Collapse {open}>
    <Toolbar.Button aria-label="Crop"><Icon icon={cropIcon} /></Toolbar.Button>
    <Toolbar.Button aria-label="Rotate"><Icon icon={rotateIcon} /></Toolbar.Button>
    <Toolbar.Button aria-label="Adjust"><Icon icon={tuneIcon} /></Toolbar.Button>
  </Toolbar.Collapse>
  <Toolbar.Button
    variant="filled"
    tabindex={0}
    aria-label={open ? 'Done' : 'Edit'}
    aria-expanded={open}
    onclick={() => (open = !open)}
  >
    <Icon icon={open ? checkIcon : editIcon} />
  </Toolbar.Button>
</Toolbar.Root>
```

## Docked

Use `variant="docked"` for a toolbar that fills the bottom of the window. The items are spread out. Add `justify-center gap-8` to keep them in the center of wide windows.

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import arrowBackIcon from '@material-symbols/svg-600/rounded/arrow_back.svg?raw';
  import arrowForwardIcon from '@material-symbols/svg-600/rounded/arrow_forward.svg?raw';
  import moreVertIcon from '@material-symbols/svg-600/rounded/more_vert.svg?raw';
  import tabIcon from '@material-symbols/svg-600/rounded/tab.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Toolbar from '#lib/components/ui/toolbar/index.js';
</script>

<div class="flex h-64 w-full max-w-sm flex-col justify-end overflow-hidden rounded-2xl bg-surface">
  <Toolbar.Root variant="docked" aria-label="Browser">
    <Toolbar.Button aria-label="Back"><Icon icon={arrowBackIcon} /></Toolbar.Button>
    <Toolbar.Button aria-label="Forward"><Icon icon={arrowForwardIcon} /></Toolbar.Button>
    <Toolbar.Button variant="filled" shape="square" aria-label="New tab">
      <Icon icon={addIcon} />
    </Toolbar.Button>
    <Toolbar.Button aria-label="Tabs"><Icon icon={tabIcon} /></Toolbar.Button>
    <Toolbar.Button aria-label="More"><Icon icon={moreVertIcon} /></Toolbar.Button>
  </Toolbar.Root>
</div>
```
