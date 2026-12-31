---
title: RTL
description: Using the components in right-to-left languages.
---

Components mirror themselves in right-to-left pages. Set the direction in two places.

## Set the page direction

```html title="src/app.html"
<html lang="ar" dir="rtl"></html>
```

## Set the component direction

Menus, sliders and other components based on Bits UI do not read the direction of the page, so also set it with `BitsConfig` in your root layout, around the children:

```svelte title="src/routes/+layout.svelte"
<script lang="ts">
  import './layout.css';
  import { BitsConfig } from 'bits-ui';

  let { children } = $props();
</script>

<BitsConfig dir="rtl">
  {@render children()}
</BitsConfig>
```

## Mirror icons

Icons do not mirror by default. Flip the ones that show a direction, such as arrows:

```svelte
<Icon icon={arrowForwardIcon} class="rtl:-scale-x-100" />
```
