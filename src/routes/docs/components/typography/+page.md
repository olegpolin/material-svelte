---
title: Typography
description: Styles for headings, paragraphs, lists, etc.
material: https://m3.material.io/styles/typography/overview
---

```svelte run
<div class="flex flex-col gap-2">
  <p class="type-label-lg text-primary">New in this release</p>
  <h2 class="type-display-sm type-emphasized">Type that shows what matters</h2>
  <p class="type-body-lg text-on-surface-variant">
    Large styles for short and important text, small styles for everything else.
  </p>
</div>
```

The type scale is part of the theme that you add during the [installation](/docs/installation).

## Type scale

A `type-*` utility sets the font size, line height, letter spacing and weight together.

```svelte run
<script lang="ts">
  const styles = [
    { name: 'display-lg', class: 'type-display-lg' },
    { name: 'display-md', class: 'type-display-md' },
    { name: 'display-sm', class: 'type-display-sm' },
    { name: 'headline-lg', class: 'type-headline-lg' },
    { name: 'headline-md', class: 'type-headline-md' },
    { name: 'headline-sm', class: 'type-headline-sm' },
    { name: 'title-lg', class: 'type-title-lg' },
    { name: 'title-md', class: 'type-title-md' },
    { name: 'title-sm', class: 'type-title-sm' },
    { name: 'body-lg', class: 'type-body-lg' },
    { name: 'body-md', class: 'type-body-md' },
    { name: 'body-sm', class: 'type-body-sm' },
    { name: 'label-lg', class: 'type-label-lg' },
    { name: 'label-md', class: 'type-label-md' },
    { name: 'label-sm', class: 'type-label-sm' },
  ];
</script>

<div class="flex w-full flex-col gap-3">
  {#each styles as style (style.name)}
    <div class={style.class}>{style.name}</div>
  {/each}
</div>
```

- **Display** is for short, important text on large screens.
- **Headline** is for the titles of pages and sections.
- **Title** is for smaller sections, cards and dialogs.
- **Body** is for longer text.
- **Label** is for text inside components, such as buttons.

## Emphasized

Add `type-emphasized` to any style to give it more weight. Use it for selected items, important actions and headlines.

```svelte run
<div class="flex flex-col gap-2">
  <div class="type-headline-md">Headline</div>
  <div class="type-headline-md type-emphasized">Headline emphasized</div>
  <div class="type-label-lg">Label</div>
  <div class="type-label-lg type-emphasized">Label emphasized</div>
</div>
```

When you change the style at a breakpoint, repeat the emphasis.

```svelte
<h1 class="type-display-sm type-emphasized sm:type-display-md sm:type-emphasized">Title</h1>
```

## Article

Use the `typeset` class for articles and other content that you do not style yourself, such as Markdown. It styles the headings, lists, links, quotes, code and tables inside. It is not part of the theme: save [typeset.css](https://github.com/olegpolin/material-svelte/blob/main/src/routes/typeset.css) next to your `layout.css` and import it there.

```svelte
<article class="typeset">
  <h2>The joke tax</h2>
  <p>The king made a plan: he would tax the jokes in the kingdom.</p>
</article>
```

This page uses it too. These elements have no classes of their own:

> Everyone enjoys a good joke, so it is only fair that they pay for it.

- Puns: 5 gold coins
- Jokes: 10 gold coins
- One-liners: 20 gold coins

| Treasury | Happiness   |
| -------- | ----------- |
| Empty    | Overflowing |
| Full     | Modest      |

Add the `not-typeset` class to an element inside the article to leave it and its children unstyled.
