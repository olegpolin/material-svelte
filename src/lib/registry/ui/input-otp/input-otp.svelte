<script lang="ts">
  import { PinInput as InputOTPPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    inputRef = $bindable(null),
    class: className,
    value = $bindable(''),
    ...restProps
  }: InputOTPPrimitive.RootProps = $props();
</script>

<InputOTPPrimitive.Root
  bind:ref
  bind:inputRef
  bind:value
  data-slot="input-otp"
  spellcheck={false}
  class={cn('group/input-otp flex min-w-0 items-center gap-2', className)}
  {...restProps}
/>
