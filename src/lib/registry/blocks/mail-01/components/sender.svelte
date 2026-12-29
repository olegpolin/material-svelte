<script lang="ts">
  let { name, shape, color }: { name: string; shape: string; color: string } = $props();
</script>

<span
  aria-hidden="true"
  class={['grid size-12 shrink-0 place-items-center type-title-md', color]}
  style:clip-path={shape}
>
  {name[0]}
</span>
