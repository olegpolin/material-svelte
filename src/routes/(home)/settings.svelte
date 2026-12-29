<script lang="ts">
  import bluetoothIcon from '@material-symbols/svg-600/rounded/bluetooth.svg?raw';
  import darkModeIcon from '@material-symbols/svg-600/rounded/bedtime.svg?raw';
  import wifiIcon from '@material-symbols/svg-600/rounded/wifi.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';

  const settings = $state([
    { label: 'Wi-Fi', icon: wifiIcon, enabled: true },
    { label: 'Bluetooth', icon: bluetoothIcon, enabled: false },
    { label: 'Bedtime mode', icon: darkModeIcon, enabled: true },
  ]);
</script>

<div class="flex flex-col gap-0.5 overflow-hidden rounded-4xl sm:col-span-2">
  {#each settings as setting (setting.label)}
    <label
      class="flex flex-1 cursor-pointer items-center gap-4 rounded-xs bg-surface-container px-6 py-4 type-body-lg"
    >
      <Icon icon={setting.icon} />
      <span class="flex-1">{setting.label}</span>
      <Switch bind:checked={setting.enabled} aria-label={setting.label} />
    </label>
  {/each}
</div>
