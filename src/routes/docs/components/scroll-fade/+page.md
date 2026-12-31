---
title: Scroll Fade
description: Fades the edges of a scroll container that has more to show.
---

```svelte run
<script lang="ts">
  const items = Array.from({ length: 12 }, (_, index) => index + 1);
</script>

<div class="w-full max-w-xs overflow-hidden rounded-xl bg-surface-container-low">
  <div class="no-scrollbar h-72 scroll-fade overflow-y-auto">
    <div class="flex flex-col gap-1.5 p-1.5">
      {#each items as item (item)}
        <div class="rounded-md bg-surface-container-high px-3 py-2.5 type-body-md">Item {item}</div>
      {/each}
    </div>
  </div>
</div>
```

## Installation

`scroll-fade` is a set of CSS utilities in the `shadcn-svelte` package. If you set up your project with the CLI, you already have it. Otherwise, install the package and import it in your global CSS file.

```css
@import 'tailwindcss';
@import 'shadcn-svelte/tailwind.css';
```

## Usage

Add `scroll-fade` to the element that scrolls. Put the background on a wrapper, because the fade also applies to the background of the element.

```svelte
<div class="overflow-hidden rounded-xl bg-surface-container-low">
  <div class="h-72 scroll-fade overflow-y-auto">...</div>
</div>
```

The fade follows the scroll position. The top edge is sharp until you scroll, and the bottom edge becomes sharp when you reach the end.

| Class                            | Description                                      |
| -------------------------------- | ------------------------------------------------ |
| `scroll-fade`, `scroll-fade-y`   | Fades the top and bottom edges                   |
| `scroll-fade-x`                  | Fades the start and end edges                    |
| `scroll-fade-{t,b,l,r}`          | Fades one edge                                   |
| `scroll-fade-{s,e}`              | Fades the start or end edge, and mirrors in RTL  |
| `scroll-fade-<number>`           | Sets the size of the fade on the spacing scale   |
| `scroll-fade-[<value>]`          | Sets the size of the fade to a length or percent |
| `scroll-fade-{t,b,s,e}-<number>` | Sets the size of the fade on one edge            |
| `scroll-fade-none`               | Removes the fade                                 |

## No overflow

The fade only appears when the content overflows.

```svelte run
<script lang="ts">
  const items = Array.from({ length: 3 }, (_, index) => index + 1);
</script>

<div class="w-full max-w-xs overflow-hidden rounded-xl bg-surface-container-low">
  <div class="no-scrollbar scroll-fade overflow-y-auto">
    <div class="flex flex-col gap-1.5 p-1.5">
      {#each items as item (item)}
        <div class="rounded-md bg-surface-container-high px-3 py-2.5 type-body-md">Item {item}</div>
      {/each}
    </div>
  </div>
</div>
```

## Horizontal

Use `scroll-fade-x` on an element that scrolls sideways.

```svelte run
<script lang="ts">
  const tags = [
    'Design',
    'Engineering',
    'Marketing',
    'Product',
    'Research',
    'Sales',
    'Support',
    'Operations',
    'Finance',
    'Legal',
    'People',
    'Security',
  ];
</script>

<div class="w-full max-w-xs overflow-hidden rounded-xl bg-surface-container-low">
  <div class="no-scrollbar scroll-fade-x overflow-x-auto">
    <div class="flex w-max gap-1.5 p-1.5">
      {#each tags as tag (tag)}
        <div class="shrink-0 rounded-md bg-surface-container-high px-3 py-2.5 type-body-md">
          {tag}
        </div>
      {/each}
    </div>
  </div>
</div>
```

## One edge

```svelte run
<script lang="ts">
  const items = [
    'Inbox triage',
    'Design review',
    'API contract',
    'QA pass',
    'Launch notes',
    'Metrics follow-up',
  ];

  const tags = [
    'Design',
    'Engineering',
    'Marketing',
    'Product',
    'Research',
    'Sales',
    'Support',
    'Operations',
  ];
</script>

{#snippet edgeItems()}
  <div class="flex flex-col gap-1.5 p-1.5">
    {#each items as item (item)}
      <div class="rounded-md bg-surface-container-high px-3 py-2.5 type-body-md">
        {item}
      </div>
    {/each}
  </div>
{/snippet}

{#snippet edgeTags()}
  <div class="flex w-max gap-1.5 p-1.5">
    {#each tags as tag (tag)}
      <div class="shrink-0 rounded-md bg-surface-container-high px-3 py-2.5 type-body-md">
        {tag}
      </div>
    {/each}
  </div>
{/snippet}

<div class="flex max-w-xs min-w-0 flex-col gap-6">
  <div class="flex flex-col gap-3">
    <div class="overflow-hidden rounded-xl bg-surface-container-low">
      <div class="no-scrollbar h-36 scroll-fade-t overflow-y-auto">
        {@render edgeItems()}
      </div>
    </div>
    <p class="text-center font-mono type-body-sm text-on-surface-variant">scroll-fade-t</p>
  </div>
  <div class="flex flex-col gap-3">
    <div class="overflow-hidden rounded-xl bg-surface-container-low">
      <div class="no-scrollbar h-36 scroll-fade-b overflow-y-auto">
        {@render edgeItems()}
      </div>
    </div>
    <p class="text-center font-mono type-body-sm text-on-surface-variant">scroll-fade-b</p>
  </div>
  <div class="flex flex-col gap-3">
    <div class="overflow-hidden rounded-xl bg-surface-container-low">
      <div class="no-scrollbar scroll-fade-s overflow-x-auto">
        {@render edgeTags()}
      </div>
    </div>
    <p class="text-center font-mono type-body-sm text-on-surface-variant">scroll-fade-s</p>
  </div>
  <div class="flex flex-col gap-3">
    <div class="overflow-hidden rounded-xl bg-surface-container-low">
      <div class="no-scrollbar scroll-fade-e overflow-x-auto">
        {@render edgeTags()}
      </div>
    </div>
    <p class="text-center font-mono type-body-sm text-on-surface-variant">scroll-fade-e</p>
  </div>
</div>
```

## Size

The fade is 12% of the container and at most 40px. Use `scroll-fade-<number>` to change it.

```svelte run
<script lang="ts">
  const items = Array.from({ length: 8 }, (_, index) => index + 1);
</script>

{#snippet sizeItems()}
  <div class="flex flex-col gap-1.5 p-1.5">
    {#each items as item (item)}
      <div class="rounded-md bg-surface-container-high px-3 py-2.5 type-body-md">Item {item}</div>
    {/each}
  </div>
{/snippet}

<div class="flex w-full max-w-xs flex-col gap-6">
  <div class="flex flex-col gap-3">
    <div class="overflow-hidden rounded-xl bg-surface-container-low">
      <div class="no-scrollbar h-48 scroll-fade overflow-y-auto scroll-fade-4">
        {@render sizeItems()}
      </div>
    </div>
    <p class="text-center font-mono type-body-sm text-on-surface-variant">scroll-fade-4</p>
  </div>
  <div class="flex flex-col gap-3">
    <div class="overflow-hidden rounded-xl bg-surface-container-low">
      <div class="no-scrollbar h-48 scroll-fade overflow-y-auto scroll-fade-24">
        {@render sizeItems()}
      </div>
    </div>
    <p class="text-center font-mono type-body-sm text-on-surface-variant">scroll-fade-24</p>
  </div>
</div>
```

Set `--scroll-fade-reveal` to change the scroll distance over which the fade appears. The default is `96px`.

## None

Use `scroll-fade-none` to remove the fade, for example on large screens with `md:scroll-fade-none`.

```svelte run
<script lang="ts">
  const items = Array.from({ length: 8 }, (_, index) => index + 1);
</script>

{#snippet noneItems()}
  <div class="flex flex-col gap-1.5 p-1.5">
    {#each items as item (item)}
      <div class="rounded-md bg-surface-container-high px-3 py-2.5 type-body-md">Item {item}</div>
    {/each}
  </div>
{/snippet}

<div class="flex max-w-xs min-w-0 flex-col gap-6">
  <div class="flex flex-col gap-3">
    <div class="overflow-hidden rounded-xl bg-surface-container-low">
      <div class="no-scrollbar h-48 scroll-fade overflow-y-auto">
        {@render noneItems()}
      </div>
    </div>
    <p class="text-center font-mono type-body-sm text-on-surface-variant">scroll-fade</p>
  </div>
  <div class="flex flex-col gap-3">
    <div class="overflow-hidden rounded-xl bg-surface-container-low">
      <div class="no-scrollbar h-48 scroll-fade overflow-y-auto scroll-fade-none">
        {@render noneItems()}
      </div>
    </div>
    <p class="text-center font-mono type-body-sm text-on-surface-variant">
      scroll-fade scroll-fade-none
    </p>
  </div>
</div>
```

## Browser support

Browsers without [scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations) show a fade that does not follow the scroll position.

## RTL

```svelte run
<script lang="ts">
  const tags = [
    'تصميم',
    'هندسة',
    'تسويق',
    'منتج',
    'أبحاث',
    'مبيعات',
    'دعم',
    'عمليات',
    'مالية',
    'قانوني',
  ];
</script>

<div class="w-full max-w-xs overflow-hidden rounded-xl bg-surface-container-low" dir="rtl">
  <div class="no-scrollbar scroll-fade-x overflow-x-auto">
    <div class="flex w-max gap-1.5 p-1.5">
      {#each tags as tag (tag)}
        <div class="shrink-0 rounded-md bg-surface-container-high px-3 py-2.5 type-body-md">
          {tag}
        </div>
      {/each}
    </div>
  </div>
</div>
```
