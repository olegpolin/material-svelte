<script lang="ts">
  // Written out in full, so that Tailwind finds the classes.
  const styles = {
    'Display large': 'type-display-lg',
    'Display medium': 'type-display-md',
    'Display small': 'type-display-sm',
    'Headline large': 'type-headline-lg',
    'Headline medium': 'type-headline-md',
    'Headline small': 'type-headline-sm',
    'Title large': 'type-title-lg',
    'Title medium': 'type-title-md',
    'Title small': 'type-title-sm',
    'Body large': 'type-body-lg',
    'Body medium': 'type-body-md',
    'Body small': 'type-body-sm',
    'Label large': 'type-label-lg',
    'Label medium': 'type-label-md',
    'Label small': 'type-label-sm',
  };
</script>

<ul class="flex flex-col gap-0.5 overflow-hidden rounded-2xl">
  {#each Object.entries(styles) as [name, style] (name)}
    <li
      class="grid items-baseline gap-x-8 gap-y-2 overflow-hidden rounded-xs bg-surface-container-low px-6 py-5 md:grid-cols-[9rem_1fr_1fr]"
    >
      <code class="font-mono type-label-md text-on-surface-variant">{style}</code>
      <span class={style}>{name}</span>
      <span class={['type-emphasized', style]}>{name}</span>
    </li>
  {/each}
</ul>
