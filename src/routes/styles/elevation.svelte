<script lang="ts">
  const levels = ['shadow-none', 'shadow-xs', 'shadow-sm', 'shadow-md', 'shadow-lg', 'shadow-xl'];
</script>

<div class="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
  {#each levels as shadow, level (shadow)}
    <div
      class={['flex h-32 flex-col justify-between rounded-lg bg-surface-container-low p-4', shadow]}
    >
      <span class="type-title-md">Level {level}</span>
      <code class="font-mono type-label-md text-on-surface-variant">{shadow}</code>
    </div>
  {/each}
</div>
