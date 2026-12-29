---
title: Attachment
description: Displays a file or image attachment with media, metadata, upload state, and actions.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import codeIcon from '@material-symbols/svg-600/rounded/code.svg?raw';
  import * as Attachment from '#lib/components/ui/attachment/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';

  const images = [
    {
      name: 'workspace.png',
      meta: 'PNG · 820 KB',
      src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80',
      alt: 'Workspace',
    },
    {
      name: 'desk-reference.jpg',
      meta: 'JPG · 1.1 MB',
      src: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900&auto=format&fit=crop&q=80',
      alt: 'Desk',
    },
    {
      name: 'office-reference.jpg',
      meta: 'JPG · 940 KB',
      src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80',
      alt: 'Office',
    },
  ];
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <Attachment.Group>
    {#each images as image (image.name)}
      <Attachment.Root orientation="vertical">
        <Attachment.Media variant="image">
          <img src={image.src} alt={image.alt} />
        </Attachment.Media>
        <Attachment.Content>
          <Attachment.Title>{image.name}</Attachment.Title>
          <Attachment.Description>{image.meta}</Attachment.Description>
        </Attachment.Content>
      </Attachment.Root>
    {/each}
  </Attachment.Group>
  <Attachment.Root state="uploading" class="w-full">
    <Attachment.Media>
      <Spinner />
    </Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>sales-dashboard.pdf</Attachment.Title>
      <Attachment.Description>Uploading · 64%</Attachment.Description>
    </Attachment.Content>
    <Attachment.Actions>
      <Attachment.Action aria-label="Cancel upload">
        <Icon icon={closeIcon} />
      </Attachment.Action>
    </Attachment.Actions>
  </Attachment.Root>
  <Attachment.Root class="w-full">
    <Attachment.Media>
      <Icon icon={codeIcon} />
    </Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>invoice-total.ts</Attachment.Title>
      <Attachment.Description>TypeScript · 12 KB</Attachment.Description>
    </Attachment.Content>
    <Attachment.Actions>
      <Attachment.Action aria-label="Remove invoice-total.ts">
        <Icon icon={closeIcon} />
      </Attachment.Action>
    </Attachment.Actions>
  </Attachment.Root>
</div>
```

## Installation

<InstallCommand name="attachment" />

## Usage

```svelte
<script lang="ts">
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import * as Attachment from '#lib/components/ui/attachment/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Attachment.Root>
  <Attachment.Media>
    <Icon icon={descriptionIcon} />
  </Attachment.Media>
  <Attachment.Content>
    <Attachment.Title>budget.pdf</Attachment.Title>
    <Attachment.Description>PDF · 2.4 MB</Attachment.Description>
  </Attachment.Content>
  <Attachment.Actions>
    <Attachment.Action aria-label="Remove budget.pdf">
      <Icon icon={closeIcon} />
    </Attachment.Action>
  </Attachment.Actions>
</Attachment.Root>
```

## Image

Set `variant="image"` on `Attachment.Media` to show an image, and `orientation="vertical"` on the root to put the text below it.

```svelte run
<script lang="ts">
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import * as Attachment from '#lib/components/ui/attachment/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const images = [
    {
      name: 'workspace.png',
      meta: 'PNG · 820 KB',
      src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80',
      alt: 'Workspace',
    },
    {
      name: 'desk-reference.jpg',
      meta: 'JPG · 1.1 MB',
      src: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900&auto=format&fit=crop&q=80',
      alt: 'Desk',
    },
    {
      name: 'office-reference.jpg',
      meta: 'JPG · 940 KB',
      src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80',
      alt: 'Office',
    },
  ];
</script>

<div class="w-full max-w-sm">
  <Attachment.Group class="w-full">
    {#each images as image (image.name)}
      <Attachment.Root orientation="vertical">
        <Attachment.Media variant="image">
          <img src={image.src} alt={image.alt} />
        </Attachment.Media>
        <Attachment.Content>
          <Attachment.Title>{image.name}</Attachment.Title>
          <Attachment.Description>{image.meta}</Attachment.Description>
        </Attachment.Content>
        <Attachment.Actions>
          <Attachment.Action aria-label="Remove {image.name}">
            <Icon icon={closeIcon} />
          </Attachment.Action>
        </Attachment.Actions>
        <Attachment.Trigger>
          {#snippet child({ props })}
            <a
              href={image.src}
              target="_blank"
              rel="noreferrer"
              aria-label="Open {image.name}"
              {...props}
            ></a>
          {/snippet}
        </Attachment.Trigger>
      </Attachment.Root>
    {/each}
  </Attachment.Group>
</div>
```

## States

Set `state` to `idle`, `uploading`, `processing`, `error` or `done` (default). The title shimmers while a file is uploading or processing.

```svelte run
<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import refreshIcon from '@material-symbols/svg-600/rounded/refresh.svg?raw';
  import scheduleIcon from '@material-symbols/svg-600/rounded/schedule.svg?raw';
  import warningIcon from '@material-symbols/svg-600/rounded/warning.svg?raw';
  import * as Attachment from '#lib/components/ui/attachment/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-2">
  <Attachment.Root state="idle" class="w-full">
    <Attachment.Media>
      <Icon icon={scheduleIcon} />
    </Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>selected-file.pdf</Attachment.Title>
      <Attachment.Description>Ready to upload</Attachment.Description>
    </Attachment.Content>
    <Attachment.Actions>
      <Attachment.Action aria-label="Remove selected-file.pdf">
        <Icon icon={closeIcon} />
      </Attachment.Action>
    </Attachment.Actions>
  </Attachment.Root>
  <Attachment.Root state="uploading" class="w-full">
    <Attachment.Media>
      <Spinner />
    </Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>design-system.zip</Attachment.Title>
      <Attachment.Description>Uploading · 64%</Attachment.Description>
    </Attachment.Content>
    <Attachment.Actions>
      <Attachment.Action aria-label="Cancel upload">
        <Icon icon={closeIcon} />
      </Attachment.Action>
    </Attachment.Actions>
  </Attachment.Root>
  <Attachment.Root state="processing" class="w-full">
    <Attachment.Media>
      <Icon icon={descriptionIcon} />
    </Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>market-research.pdf</Attachment.Title>
      <Attachment.Description>Processing document</Attachment.Description>
    </Attachment.Content>
    <Attachment.Actions>
      <Attachment.Action aria-label="Remove market-research.pdf">
        <Icon icon={closeIcon} />
      </Attachment.Action>
    </Attachment.Actions>
  </Attachment.Root>
  <Attachment.Root state="error" class="w-full">
    <Attachment.Media>
      <Icon icon={warningIcon} />
    </Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>financial-model.xlsx</Attachment.Title>
      <Attachment.Description>Upload failed. Try again.</Attachment.Description>
    </Attachment.Content>
    <Attachment.Actions>
      <Attachment.Action aria-label="Retry upload">
        <Icon icon={refreshIcon} />
      </Attachment.Action>
      <Attachment.Action aria-label="Remove financial-model.xlsx">
        <Icon icon={closeIcon} />
      </Attachment.Action>
    </Attachment.Actions>
  </Attachment.Root>
  <Attachment.Root state="done" class="w-full">
    <Attachment.Media>
      <Icon icon={checkIcon} />
    </Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>uploaded-report.pdf</Attachment.Title>
      <Attachment.Description>Uploaded · 1.8 MB</Attachment.Description>
    </Attachment.Content>
    <Attachment.Actions>
      <Attachment.Action aria-label="Remove uploaded-report.pdf">
        <Icon icon={closeIcon} />
      </Attachment.Action>
    </Attachment.Actions>
  </Attachment.Root>
</div>
```

## Sizes

Set `size` to `md` (default), `sm` or `xs`.

```svelte run
<script lang="ts">
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import * as Attachment from '#lib/components/ui/attachment/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <Attachment.Root size="md" class="w-full">
    <Attachment.Media>
      <Icon icon={descriptionIcon} />
    </Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>Medium attachment</Attachment.Title>
      <Attachment.Description>PDF · 2.4 MB</Attachment.Description>
    </Attachment.Content>
  </Attachment.Root>
  <Attachment.Root size="sm" class="w-full">
    <Attachment.Media>
      <Icon icon={descriptionIcon} />
    </Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>Small attachment</Attachment.Title>
      <Attachment.Description>PDF · 2.4 MB</Attachment.Description>
    </Attachment.Content>
  </Attachment.Root>
  <Attachment.Root size="xs" class="w-full">
    <Attachment.Media>
      <Icon icon={descriptionIcon} />
    </Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>Extra small attachment</Attachment.Title>
    </Attachment.Content>
  </Attachment.Root>
</div>
```

## Group

`Attachment.Group` scrolls sideways when the attachments do not fit.

```svelte run
<script lang="ts">
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import codeIcon from '@material-symbols/svg-600/rounded/code.svg?raw';
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import tableIcon from '@material-symbols/svg-600/rounded/table.svg?raw';
  import * as Attachment from '#lib/components/ui/attachment/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  type Item = {
    name: string;
    meta: string;
    icon?: string;
    src?: string;
  };

  const items: Item[] = [
    { name: 'briefing-notes.pdf', meta: 'PDF · 1.4 MB', icon: descriptionIcon },
    {
      name: 'workspace.png',
      meta: 'PNG · 820 KB',
      src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80',
    },
    { name: 'customers.csv', meta: 'CSV · 18 KB', icon: tableIcon },
    { name: 'total.ts', meta: 'TS · 12 KB', icon: codeIcon },
  ];
</script>

<div class="w-full max-w-sm">
  <Attachment.Group class="w-full">
    {#each items as item (item.name)}
      <Attachment.Root class="w-64">
        {#if item.src}
          <Attachment.Media variant="image">
            <img src={item.src} alt={item.name} />
          </Attachment.Media>
        {:else if item.icon}
          <Attachment.Media>
            <Icon icon={item.icon} />
          </Attachment.Media>
        {/if}
        <Attachment.Content>
          <Attachment.Title>{item.name}</Attachment.Title>
          <Attachment.Description>{item.meta}</Attachment.Description>
        </Attachment.Content>
        <Attachment.Actions>
          <Attachment.Action aria-label="Remove {item.name}">
            <Icon icon={closeIcon} />
          </Attachment.Action>
        </Attachment.Actions>
      </Attachment.Root>
    {/each}
  </Attachment.Group>
</div>
```

## Trigger

`Attachment.Trigger` makes the whole attachment one button or link. The actions stay on top of it, so they still work on their own. Give it an `aria-label`.

```svelte run
<script lang="ts">
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import contentCopyIcon from '@material-symbols/svg-600/rounded/content_copy.svg?raw';
  import findInPageIcon from '@material-symbols/svg-600/rounded/find_in_page.svg?raw';
  import * as Attachment from '#lib/components/ui/attachment/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="w-full max-w-sm">
  <Dialog.Root>
    <Attachment.Root class="w-full">
      <Attachment.Media>
        <Icon icon={findInPageIcon} />
      </Attachment.Media>
      <Attachment.Content>
        <Attachment.Title>research-summary.pdf</Attachment.Title>
        <Attachment.Description>Open preview dialog</Attachment.Description>
      </Attachment.Content>
      <Attachment.Actions>
        <Attachment.Action aria-label="Copy link">
          <Icon icon={contentCopyIcon} />
        </Attachment.Action>
        <Attachment.Action aria-label="Remove research-summary.pdf">
          <Icon icon={closeIcon} />
        </Attachment.Action>
      </Attachment.Actions>
      <Dialog.Trigger>
        {#snippet child({ props })}
          <Attachment.Trigger {...props} aria-label="Preview research-summary.pdf" />
        {/snippet}
      </Dialog.Trigger>
    </Attachment.Root>
    <Dialog.Content class="sm:max-w-md">
      <Dialog.Header>
        <Dialog.Title>research-summary.pdf</Dialog.Title>
        <Dialog.Description>
          The attachment trigger fills the card and opens the dialog, while the actions stay
          independently clickable above it.
        </Dialog.Description>
      </Dialog.Header>
    </Dialog.Content>
  </Dialog.Root>
</div>
```
