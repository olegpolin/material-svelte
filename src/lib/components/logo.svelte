<script lang="ts">
  let { class: className }: { class?: string } = $props();
</script>

<svg viewBox="0 0 256 256" aria-hidden="true" class={['size-7', className]}>
  <rect width="256" height="256" rx="72" class="fill-primary" />
  <path
    d="M174 65 65 174M186 128l-58 58"
    stroke-width="30"
    stroke-linecap="round"
    class="stroke-on-primary"
  />
</svg>
