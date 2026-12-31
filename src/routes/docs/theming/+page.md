---
title: Theming
description: Use Material's design tokens to change the look of your app.
---

The theme is a set of design tokens in your global stylesheet. Change a token and every component follows. You can try them all on the [Styles](/styles) page.

## Color

Colors are named after their role, as in Material. Each role is a CSS variable and a Tailwind color, and the `on-` role is for content on top of it:

```svelte
<div class="bg-primary-container text-on-primary-container">Hello</div>
```

Make a color scheme from your own color on the [Styles](/styles) page, then paste it at the end of your stylesheet. Paste it again if you add the theme another time, because that resets the colors. Values in `:root` are for light mode and values in `.dark` are for dark mode:

```css title="src/routes/layout.css"
:root {
  --primary: #6750a4;
  --on-primary: #ffffff;
}

.dark {
  --primary: #d0bcff;
  --on-primary: #381e72;
}
```

The names of shadcn-svelte, such as `bg-background` and `text-muted-foreground`, still work. They point to the matching role, so components from other registries get your colors too.

## Typography

There are 15 type styles, from `type-display-lg` to `type-label-sm`. Add `type-emphasized` for the bolder and rounder version:

```svelte
<h1 class="type-headline-lg type-emphasized">Good morning</h1>
<p class="type-body-lg">You have two new messages.</p>
```

## Shape

Tailwind's `rounded-*` classes use Material's corner sizes, from `rounded-xs` (4px) to `rounded-4xl` (48px).

## Elevation

The classes `shadow-xs` to `shadow-xl` are Material's elevation levels 1 to 5.

## Motion

Material moves things with springs. Use `spring-fast`, `spring` or `spring-slow` for position, size and shape, and `effects-fast`, `effects` or `effects-slow` for color and opacity:

```svelte
<div class="transition-[border-radius] spring-fast hover:rounded-3xl">Hover me</div>
```

Springs turn off when the user prefers reduced motion.

## Interaction

These classes add Material's interaction states to your own elements:

| Class          | Result                                                           |
| -------------- | ---------------------------------------------------------------- |
| `state-layer`  | A layer in the text color on hover, focus and press              |
| `focus-ring`   | An outline on keyboard focus                                     |
| `touch-target` | A touch area of at least 48px, without changing the visible size |
