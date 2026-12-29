<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import contentCopyIcon from '@material-symbols/svg-600/rounded/content_copy.svg?raw';
  import { Copy } from '#lib/copy.svelte.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  let { text }: { text: string } = $props();

  const copy = new Copy();
</script>

<Button
  variant="text"
  size="icon-xs"
  class="absolute top-2 right-2 bg-surface-container"
  aria-label={copy.copied ? 'Copied' : 'Copy'}
  onclick={() => copy.write(text)}
>
  <Icon icon={copy.copied ? checkIcon : contentCopyIcon} />
</Button>
