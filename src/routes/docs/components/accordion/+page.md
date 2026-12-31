---
title: Accordion
description: A vertically stacked set of interactive headings that each reveal a section of content.
doc: https://bits-ui.com/docs/components/accordion
api: https://bits-ui.com/docs/components/accordion#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';
</script>

<Accordion.Root type="single" value="shipping" class="max-w-md">
  <Accordion.Item value="shipping">
    <Accordion.Trigger>What are your shipping options?</Accordion.Trigger>
    <Accordion.Content>
      Standard shipping takes 5 to 7 days and is free. Express shipping takes 2 to 3 days.
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="returns">
    <Accordion.Trigger>What is your return policy?</Accordion.Trigger>
    <Accordion.Content>
      You can return items within 30 days. We refund you when we receive the item.
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="support">
    <Accordion.Trigger>How can I contact support?</Accordion.Trigger>
    <Accordion.Content>
      Send us an email or start a chat. We answer within one business day.
    </Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
```

## Installation

<InstallCommand name="accordion" />

## Usage

```svelte
<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';
</script>

<Accordion.Root type="single">
  <Accordion.Item value="item-1">
    <Accordion.Trigger>Title</Accordion.Trigger>
    <Accordion.Content>Content</Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
```

## Multiple

Use `type="multiple"` to allow more than one open item.

```svelte run
<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';

  const items = [
    { title: 'Notifications', content: 'Choose which emails and push messages you receive.' },
    { title: 'Privacy', content: 'Control who can see your profile and your activity.' },
    { title: 'Storage', content: 'See how much space your files take and free some of it.' },
  ];
</script>

<Accordion.Root type="multiple" value={['Notifications', 'Privacy']} class="max-w-md">
  {#each items as { title, content } (title)}
    <Accordion.Item value={title}>
      <Accordion.Trigger>{title}</Accordion.Trigger>
      <Accordion.Content>{content}</Accordion.Content>
    </Accordion.Item>
  {/each}
</Accordion.Root>
```

## Disabled

Use the `disabled` prop on an item.

```svelte run
<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';
</script>

<Accordion.Root type="single" class="max-w-md">
  <Accordion.Item value="history">
    <Accordion.Trigger>Can I see my order history?</Accordion.Trigger>
    <Accordion.Content>Yes, all of your orders are on your account page.</Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="premium" disabled>
    <Accordion.Trigger>What does the premium plan include?</Accordion.Trigger>
    <Accordion.Content>Priority support and more storage.</Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
```

## Icons

Place an icon and the text inside the trigger.

```svelte run
<script lang="ts">
  import creditCardIcon from '@material-symbols/svg-600/rounded/credit_card.svg?raw';
  import localShippingIcon from '@material-symbols/svg-600/rounded/local_shipping.svg?raw';
  import * as Accordion from '#lib/components/ui/accordion/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Accordion.Root type="single" class="max-w-md">
  <Accordion.Item value="delivery">
    <Accordion.Trigger>
      <Icon icon={localShippingIcon} class="text-on-surface-variant" />
      <span class="flex-1">Delivery</span>
    </Accordion.Trigger>
    <Accordion.Content>Your order arrives on Thursday.</Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="payment">
    <Accordion.Trigger>
      <Icon icon={creditCardIcon} class="text-on-surface-variant" />
      <span class="flex-1">Payment</span>
    </Accordion.Trigger>
    <Accordion.Content>You paid with a card that ends in 4242.</Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
```
