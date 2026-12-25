---
title: Components
description: Every shadcn-svelte component, and the ones that only exist in Material.
---

<script>
  import { aiElements, components } from '#lib/navigation.js';
</script>

{#snippet list(items)}
  <ul class="not-typeset mt-6 grid gap-0.5 overflow-hidden rounded-2xl sm:grid-cols-2">
    {#each items as { title, description, href } (href)}
      <li class="flex">
        <a {href} class="state-layer flex flex-1 flex-col gap-1 rounded-xs bg-surface-container-low px-5 py-4 focus-ring -outline-offset-3!">
          <span class="type-title-md">{title}</span>
          <span class="type-body-md text-on-surface-variant">{description}</span>
        </a>
      </li>
    {/each}
  </ul>
{/snippet}

{@render list(components)}

## AI Elements

{@render list(aiElements)}
