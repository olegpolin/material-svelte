<script lang="ts">
  import wavingHandIcon from '@material-symbols/svg-600/rounded/waving_hand-fill.svg?raw';
  import type { HTMLFormAttributes } from 'svelte/elements';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { flower } from '#lib/registry/lib/shapes.js';
  import { cn } from '#lib/utils.js';

  let { class: className, ...restProps }: HTMLFormAttributes = $props();

  const providers = [
    {
      name: 'Google',
      logo: 'M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z',
    },
    {
      name: 'Apple',
      logo: 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701',
    },
  ];
</script>

<form class={cn('flex w-full max-w-sm flex-col gap-8', className)} {...restProps}>
  <header class="flex flex-col items-center gap-2 text-center">
    <div
      class="mb-4 grid size-24 place-items-center bg-primary-container text-on-primary-container"
      style:clip-path={flower}
    >
      <Icon icon={wavingHandIcon} class="size-10" />
    </div>
    <h1 class="type-headline-md type-emphasized">Welcome to Acme</h1>
    <p class="type-body-lg text-on-surface-variant">Sign in with your email address</p>
  </header>
  <Field.Group>
    <Input label="Email" type="email" autocomplete="email" required />
    <Button type="submit" size="md">Continue</Button>
    <Field.Separator class="my-0">or</Field.Separator>
    <div class="flex flex-col gap-2">
      {#each providers as { name, logo } (name)}
        <Button variant="tonal" size="md">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={logo} /></svg>
          Continue with {name}
        </Button>
      {/each}
    </div>
  </Field.Group>
  <Field.Description class="text-center">
    By continuing, you agree to our <a href="##">Terms</a> and <a href="##">Privacy Policy</a>.
  </Field.Description>
</form>
