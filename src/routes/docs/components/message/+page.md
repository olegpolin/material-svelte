---
title: Message
description: Displays a message in a conversation, with optional avatar, header, footer, and alignment.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Marker from '#lib/components/ui/marker/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-6">
  <Message.Root align="end">
    <Message.Avatar>
      <Avatar.Root>
        <Avatar.Fallback>ME</Avatar.Fallback>
      </Avatar.Root>
    </Message.Avatar>
    <Message.Content>
      <Bubble.Root>
        <Bubble.Content>Deploying to prod real quick.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Avatar>
      <Avatar.Root>
        <Avatar.Fallback>R</Avatar.Fallback>
      </Avatar.Root>
    </Message.Avatar>
    <Message.Content>
      <Bubble.Root variant="surface">
        <Bubble.Content>It's 4:55 PM. On a Friday.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root align="end">
    <Message.Avatar>
      <Avatar.Root>
        <Avatar.Fallback>ME</Avatar.Fallback>
      </Avatar.Root>
    </Message.Avatar>
    <Message.Content>
      <Bubble.Root>
        <Bubble.Content>It's a one-line change.</Bubble.Content>
      </Bubble.Root>
      <Message.Footer>Delivered</Message.Footer>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Avatar>
      <Avatar.Root>
        <Avatar.Fallback>R</Avatar.Fallback>
      </Avatar.Root>
    </Message.Avatar>
    <Message.Content>
      <Bubble.Group>
        <Bubble.Root variant="surface">
          <Bubble.Content>It's always a one-line change 😭.</Bubble.Content>
        </Bubble.Root>
        <Bubble.Root variant="surface">
          <Bubble.Content>Alright, let me take a look.</Bubble.Content>
          <Bubble.Reactions aria-label="Reactions: thumbs up">
            <span>👍</span>
          </Bubble.Reactions>
        </Bubble.Root>
      </Bubble.Group>
    </Message.Content>
  </Message.Root>
  <Marker.Root role="status">
    <Marker.Content class="shimmer">
      <span class="type-emphasized">Oliver</span> is typing...
    </Marker.Content>
  </Marker.Root>
</div>
```

## Installation

<InstallCommand name="message" />

## Usage

`Message` places the avatar, header and footer around the message. Use a [Bubble](/docs/components/bubble) for the message itself.

```svelte
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
</script>

<Message.Root>
  <Message.Avatar>
    <Avatar.Root>
      <Avatar.Fallback>A</Avatar.Fallback>
    </Avatar.Root>
  </Message.Avatar>
  <Message.Content>
    <Message.Header>Ada</Message.Header>
    <Bubble.Root variant="surface">
      <Bubble.Content>Are we still on for lunch?</Bubble.Content>
    </Bubble.Root>
    <Message.Footer>12:30</Message.Footer>
  </Message.Content>
</Message.Root>
```

## Avatar

The avatar lines up with the bottom of the message. Set `align="end"` on the message to move everything to the other side.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-6">
  <Message.Root>
    <Message.Avatar>
      <Avatar.Root>
        <Avatar.Fallback>R</Avatar.Fallback>
      </Avatar.Root>
    </Message.Avatar>
    <Message.Content>
      <Bubble.Root variant="surface">
        <Bubble.Content>The build failed during dependency installation.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root align="end">
    <Message.Avatar>
      <Avatar.Root>
        <Avatar.Fallback>ME</Avatar.Fallback>
      </Avatar.Root>
    </Message.Avatar>
    <Message.Content>
      <Bubble.Root>
        <Bubble.Content>Can you share the exact error?</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Avatar>
      <Avatar.Root>
        <Avatar.Fallback>R</Avatar.Fallback>
      </Avatar.Root>
    </Message.Avatar>
    <Message.Content>
      <Bubble.Group>
        <Bubble.Root variant="surface">
          <Bubble.Content>Here's the error from the logs</Bubble.Content>
        </Bubble.Root>
        <Bubble.Root variant="surface">
          <Bubble.Content>
            Something went wrong with the build. The libraries are not installed correctly. Try
            running the build again.
          </Bubble.Content>
        </Bubble.Root>
      </Bubble.Group>
    </Message.Content>
  </Message.Root>
</div>
```

## Group

Use `Message.Group` for messages from the same sender. Give the earlier messages an empty `Message.Avatar` to keep them in line with the last one.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-6">
  <Message.Group>
    <Message.Root>
      <Message.Avatar />
      <Message.Content>
        <Bubble.Root variant="surface">
          <Bubble.Content>I checked the registry addresses.</Bubble.Content>
        </Bubble.Root>
      </Message.Content>
    </Message.Root>
    <Message.Root>
      <Message.Avatar>
        <Avatar.Root>
          <Avatar.Fallback>AC</Avatar.Fallback>
        </Avatar.Root>
      </Message.Avatar>
      <Message.Content>
        <Bubble.Root variant="surface">
          <Bubble.Content>
            The component and example JSON now live under the UI registry.
          </Bubble.Content>
        </Bubble.Root>
      </Message.Content>
    </Message.Root>
  </Message.Group>
</div>
```

## Header and footer

Use `Message.Header` for the name of the sender and `Message.Footer` for a time or a status.

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Message.Root>
    <Message.Content>
      <Message.Header>Olivia</Message.Header>
      <Bubble.Root variant="surface">
        <Bubble.Content>I already checked the logs.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root>
        <Bubble.Content>Send the report to the team. Ping @Mary if you need help.</Bubble.Content>
      </Bubble.Root>
      <Message.Footer>
        <div>Read <span class="font-normal">Yesterday</span></div>
      </Message.Footer>
    </Message.Content>
  </Message.Root>
</div>
```

## Actions

Put actions such as copy and retry in `Message.Footer`. Give each icon button an `aria-label`.

```svelte run
<script lang="ts">
  import contentCopyIcon from '@material-symbols/svg-600/rounded/content_copy.svg?raw';
  import refreshIcon from '@material-symbols/svg-600/rounded/refresh.svg?raw';
  import thumbDownIcon from '@material-symbols/svg-600/rounded/thumb_down.svg?raw';
  import thumbUpIcon from '@material-symbols/svg-600/rounded/thumb_up.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Message.Root>
    <Message.Content>
      <Bubble.Root variant="surface">
        <Bubble.Content>The install failure is coming from the workspace package.</Bubble.Content>
      </Bubble.Root>
      <Message.Footer>
        <Button variant="text" size="icon-sm" aria-label="Copy" title="Copy">
          <Icon icon={contentCopyIcon} />
        </Button>
        <Button variant="text" size="icon-sm" aria-label="Like" title="Like">
          <Icon icon={thumbUpIcon} />
        </Button>
        <Button variant="text" size="icon-sm" aria-label="Dislike" title="Dislike">
          <Icon icon={thumbDownIcon} />
        </Button>
      </Message.Footer>
    </Message.Content>
  </Message.Root>
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root>
        <Bubble.Content>Okay drop me a link. Taking a look...</Bubble.Content>
      </Bubble.Root>
      <Message.Footer class="gap-2">
        <span class="font-normal text-error">Failed to send</span>
        <Button variant="text" size="icon-xs" title="Retry" aria-label="Retry">
          <Icon icon={refreshIcon} />
        </Button>
      </Message.Footer>
    </Message.Content>
  </Message.Root>
</div>
```

## Attachment

Show files with an [Attachment](/docs/components/attachment) next to the bubble.

```svelte run
<script lang="ts">
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import downloadIcon from '@material-symbols/svg-600/rounded/download.svg?raw';
  import * as Attachment from '#lib/components/ui/attachment/index.js';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Message.Root align="end">
    <Message.Content>
      <Attachment.Root orientation="vertical">
        <Attachment.Media variant="image">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80"
            alt="Workspace"
          />
        </Attachment.Media>
      </Attachment.Root>
      <Bubble.Root>
        <Bubble.Content>
          Here's the image. Can you add it to the PDF? Use it for the cover page.
        </Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content>
      <Bubble.Root variant="surface">
        <Bubble.Content>
          Done. Here's the PDF with the image added as the cover page.
        </Bubble.Content>
      </Bubble.Root>
      <Attachment.Root>
        <Attachment.Media>
          <Icon icon={descriptionIcon} />
        </Attachment.Media>
        <Attachment.Content>
          <Attachment.Title>sales-dashboard.pdf</Attachment.Title>
          <Attachment.Description>PDF · 2.4 MB</Attachment.Description>
        </Attachment.Content>
        <Attachment.Actions>
          <Attachment.Action
            type="button"
            title="Download"
            aria-label="Download"
            size="icon-sm"
            variant="tonal"
          >
            <Icon icon={downloadIcon} />
          </Attachment.Action>
        </Attachment.Actions>
      </Attachment.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root>
        <Bubble.Content>Thanks. Looks good.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
</div>
```
