<script lang="ts">
  import type { Snippet } from 'svelte';

  let { children }: { children: Snippet } = $props();
</script>

<div class="typeset-scroll">
  <table>
    {@render children()}
  </table>
</div>
