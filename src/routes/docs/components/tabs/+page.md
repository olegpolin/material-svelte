---
title: Tabs
description: A set of layered sections of content—known as tab panels—that are displayed one at a time.
material: https://m3.material.io/components/tabs/overview
doc: https://bits-ui.com/docs/components/tabs
api: https://bits-ui.com/docs/components/tabs#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import flightIcon from '@material-symbols/svg-600/rounded/flight.svg?raw';
  import luggageIcon from '@material-symbols/svg-600/rounded/luggage.svg?raw';
  import exploreIcon from '@material-symbols/svg-600/rounded/explore.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root value="flights" class="w-full max-w-md">
  <Tabs.List>
    <Tabs.Trigger value="flights"><Icon icon={flightIcon} />Flights</Tabs.Trigger>
    <Tabs.Trigger value="trips"><Icon icon={luggageIcon} />Trips</Tabs.Trigger>
    <Tabs.Trigger value="explore"><Icon icon={exploreIcon} />Explore</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="flights" class="px-4">
    Your flight to Lisbon leaves on Friday at 9:40 from gate B12.
  </Tabs.Content>
  <Tabs.Content value="trips" class="px-4">You have two trips planned this year.</Tabs.Content>
  <Tabs.Content value="explore" class="px-4">
    Places near you that are worth a weekend.
  </Tabs.Content>
</Tabs.Root>
```

## Installation

<InstallCommand name="tabs" />

## Usage

```svelte
<script lang="ts">
  import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root value="account" class="w-96">
  <Tabs.List>
    <Tabs.Trigger value="account">Account</Tabs.Trigger>
    <Tabs.Trigger value="password">Password</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="account">Make changes to your account here.</Tabs.Content>
  <Tabs.Content value="password">Change your password here.</Tabs.Content>
</Tabs.Root>
```

## Secondary

Primary tabs sit at the top of the content, under an app bar. Use `variant="secondary"` on `Tabs.List` to separate related content inside a page.

```svelte run
<script lang="ts">
  import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root value="overview" class="w-full max-w-md">
  <Tabs.List variant="secondary">
    <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
    <Tabs.Trigger value="specs">Specs</Tabs.Trigger>
    <Tabs.Trigger value="reviews">Reviews</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="overview" class="px-4">
    A light backpack with room for a laptop and a change of clothes.
  </Tabs.Content>
  <Tabs.Content value="specs" class="px-4">24 liters, 780 grams, recycled nylon.</Tabs.Content>
  <Tabs.Content value="reviews" class="px-4">Rated 4.7 by 312 people.</Tabs.Content>
</Tabs.Root>
```

## Icons

Primary tabs place an icon above the label. Add `data-icon="inline-start"` to the icon to keep it beside the label. Secondary tabs always use inline icons.

```svelte run
<script lang="ts">
  import codeIcon from '@material-symbols/svg-600/rounded/code.svg?raw';
  import visibilityIcon from '@material-symbols/svg-600/rounded/visibility.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<div class="flex w-full max-w-md flex-col gap-8">
  <Tabs.Root value="preview">
    <Tabs.List>
      <Tabs.Trigger value="preview">
        <Icon icon={visibilityIcon} data-icon="inline-start" />Preview
      </Tabs.Trigger>
      <Tabs.Trigger value="code">
        <Icon icon={codeIcon} data-icon="inline-start" />Code
      </Tabs.Trigger>
    </Tabs.List>
  </Tabs.Root>
  <Tabs.Root value="preview">
    <Tabs.List variant="secondary">
      <Tabs.Trigger value="preview"><Icon icon={visibilityIcon} />Preview</Tabs.Trigger>
      <Tabs.Trigger value="code"><Icon icon={codeIcon} />Code</Tabs.Trigger>
    </Tabs.List>
  </Tabs.Root>
</div>
```

## Scrollable

Tabs share the width of the list and scroll when they do not fit. The selected tab moves to the center. Add `flex-none` to the tabs to keep them at the start of a wide list.

```svelte run
<script lang="ts">
  import * as Tabs from '#lib/components/ui/tabs/index.js';

  const topics = [
    'For you',
    'Technology',
    'Business',
    'Entertainment',
    'Sports',
    'Science',
    'Health',
    'Travel',
  ];
</script>

<Tabs.Root value="For you" class="w-full max-w-md">
  <Tabs.List>
    {#each topics as topic (topic)}
      <Tabs.Trigger value={topic} class="flex-none">{topic}</Tabs.Trigger>
    {/each}
  </Tabs.List>
  {#each topics as topic (topic)}
    <Tabs.Content value={topic} class="px-4">The latest stories in {topic}.</Tabs.Content>
  {/each}
</Tabs.Root>
```

## Vertical

Use `orientation="vertical"` for vertical tabs.

```svelte run
<script lang="ts">
  import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root value="account" orientation="vertical" class="w-full max-w-md">
  <Tabs.List>
    <Tabs.Trigger value="account">Account</Tabs.Trigger>
    <Tabs.Trigger value="password">Password</Tabs.Trigger>
    <Tabs.Trigger value="notifications">Notifications</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="account" class="py-3.5">Change your name and profile photo.</Tabs.Content>
  <Tabs.Content value="password" class="py-3.5">Your password was changed in May.</Tabs.Content>
  <Tabs.Content value="notifications" class="py-3.5">You get a summary every morning.</Tabs.Content>
</Tabs.Root>
```

## Disabled

```svelte run
<script lang="ts">
  import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root value="home" class="w-full max-w-md">
  <Tabs.List>
    <Tabs.Trigger value="home">Home</Tabs.Trigger>
    <Tabs.Trigger value="settings" disabled>Disabled</Tabs.Trigger>
  </Tabs.List>
</Tabs.Root>
```
