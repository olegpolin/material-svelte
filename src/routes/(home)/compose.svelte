<script lang="ts">
  import draftIcon from '@material-symbols/svg-600/rounded/draft.svg?raw';
  import scheduleIcon from '@material-symbols/svg-600/rounded/schedule_send.svg?raw';
  import sendIcon from '@material-symbols/svg-600/rounded/send-fill.svg?raw';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import * as SplitButton from '#lib/components/ui/split-button/index.js';
</script>

<div class="flex flex-col gap-4 rounded-4xl border p-6 sm:col-span-2">
  <Input label="To" type="email" value="ada@example.com" />
  <div class="flex flex-wrap items-center gap-4">
    <Input label="Message" class="min-w-48 flex-1" />
    <SplitButton.Root>
      <SplitButton.Leading><Icon icon={sendIcon} /> Send</SplitButton.Leading>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet child({ props })}
            <SplitButton.Trailing {...props} aria-label="More options" />
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content align="end">
          <DropdownMenu.Item><Icon icon={scheduleIcon} /> Schedule send</DropdownMenu.Item>
          <DropdownMenu.Item><Icon icon={draftIcon} /> Save draft</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </SplitButton.Root>
  </div>
</div>
