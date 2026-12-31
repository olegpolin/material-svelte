<script lang="ts">
  import darkModeIcon from '@material-symbols/svg-600/rounded/dark_mode.svg?raw';
  import lightModeIcon from '@material-symbols/svg-600/rounded/light_mode.svg?raw';
  import { toggleMode } from 'mode-watcher';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  function onkeydown(e: KeyboardEvent) {
    if (e.key.toLowerCase() !== 'd' || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    // Ignore typing in fields and type-to-select in menus.
    if (
      (e.target as Element).closest(
        'input, textarea, select, [contenteditable], [role=menu], [role=combobox]',
      )
    )
      return;
    toggleMode();
  }
</script>

<svelte:window {onkeydown} />

<Button
  variant="text"
  size="icon-sm"
  title="Toggle theme (D)"
  aria-label="Toggle theme"
  aria-keyshortcuts="d"
  onclick={toggleMode}
>
  <Icon icon={darkModeIcon} class="dark:hidden" />
  <Icon icon={lightModeIcon} class="hidden dark:block" />
</Button>
