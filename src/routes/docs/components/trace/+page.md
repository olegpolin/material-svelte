---
title: Trace
description: The building block for reasoning, tool calls, sources and more.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import arrowOutwardIcon from '@material-symbols/svg-600/rounded/arrow_outward.svg?raw';
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import errorIcon from '@material-symbols/svg-600/rounded/error.svg?raw';
  import languageIcon from '@material-symbols/svg-600/rounded/language.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const commands = [
    { command: 'pnpm --version', output: '10.18.0' },
    {
      command: 'git diff --stat HEAD~1',
      output: ' package.json | 2 +-\n 1 file changed, 1 insertion(+), 1 deletion(-)',
    },
    {
      command: 'pnpm install --frozen-lockfile',
      output:
        'ERR_PNPM_OUTDATED_LOCKFILE  Cannot install with "frozen-lockfile" because pnpm-lock.yaml is not up to date with package.json',
      failed: true,
    },
  ];

  const sources = [
    { title: 'pnpm install', url: 'https://pnpm.io/cli/install' },
    { title: 'Continuous integration', url: 'https://pnpm.io/continuous-integration' },
  ];

  // Thinking, then the commands, then the answer.
  const total = commands.length + 1;
  let step = $state(total);

  async function replay() {
    for (step = 0; step < total; step += 1) {
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }
  }
</script>

{#snippet thought()}
  <Trace.Line status={step === 0 ? 'running' : undefined}>
    <Trace.Icon>
      {#if step === 0}<Spinner />{:else}<Icon icon={checkCircleIcon} />{/if}
    </Trace.Icon>
    <Trace.Title>{step === 0 ? 'Thinking' : 'Thought for 5s'}</Trace.Title>
  </Trace.Line>
{/snippet}

<div class="flex min-h-112 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>Why does pnpm install fail in CI?</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <Trace.Root>
        <Trace.Collapsible>
          <Trace.CollapsibleTrigger>{@render thought()}</Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>
            CI installs with a frozen lockfile, so the install stops when package.json and
            pnpm-lock.yaml disagree. I should check what the last commit changed.
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
        {#each commands.slice(0, step) as { command, output, failed }, index (command)}
          {#if index + 1 === step}
            <Trace.Line status="running">
              <Trace.Icon><Spinner /></Trace.Icon>
              <Trace.Title>Running {command}</Trace.Title>
            </Trace.Line>
          {:else}
            <Trace.Collapsible open={failed}>
              <Trace.CollapsibleTrigger>
                <Trace.Line status={failed ? 'error' : undefined}>
                  <Trace.Icon><Icon icon={failed ? errorIcon : checkCircleIcon} /></Trace.Icon>
                  <Trace.Title>{failed ? 'Failed to run' : 'Ran'} {command}</Trace.Title>
                </Trace.Line>
              </Trace.CollapsibleTrigger>
              <Trace.CollapsibleContent>
                <CodeBlock.Root size="sm" variant={failed ? 'error' : 'filled'}>
                  <CodeBlock.Content wrap class="max-h-64" code={output} />
                </CodeBlock.Root>
              </Trace.CollapsibleContent>
            </Trace.Collapsible>
          {/if}
        {/each}
        {#if step === total}
          <Trace.Collapsible>
            <Trace.CollapsibleTrigger>
              <Trace.Line>
                <Trace.Icon><Icon icon={languageIcon} /></Trace.Icon>
                <Trace.Title>Used {sources.length} sources</Trace.Title>
              </Trace.Line>
            </Trace.CollapsibleTrigger>
            <Trace.CollapsibleContent>
              <Trace.Root>
                {#each sources as source (source.url)}
                  <a href={source.url} target="_blank" rel="noreferrer">
                    <Trace.Line>
                      <Trace.Title>
                        {source.title}
                        <span class="sr-only">(opens in a new tab)</span>
                      </Trace.Title>
                      <Trace.Icon><Icon icon={arrowOutwardIcon} /></Trace.Icon>
                    </Trace.Line>
                  </a>
                {/each}
              </Trace.Root>
            </Trace.CollapsibleContent>
          </Trace.Collapsible>
        {/if}
      </Trace.Root>
      {#if step === total}
        <p>
          The last commit bumped a version in package.json without updating pnpm-lock.yaml. Run pnpm
          install locally and commit the lockfile.
        </p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if step === total}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

## Installation

<InstallCommand name="trace" />

## Usage

```svelte
<script lang="ts">
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root>
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon><Icon icon={terminalIcon} /></Trace.Icon>
        <Trace.Title>Ran the tests</Trace.Title>
        <Trace.Description>12s</Trace.Description>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>42 tests passed.</Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Static

A line that does not open.

```svelte run
<script lang="ts">
  import forkRightIcon from '@material-symbols/svg-600/rounded/fork_right.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <Trace.Line>
    <Trace.Icon>
      <Icon icon={forkRightIcon} />
    </Trace.Icon>
    <Trace.Title>Created branch fix/frozen-lockfile</Trace.Title>
  </Trace.Line>
</Trace.Root>
```

## Status

Set `status` to `running`, `pending` or `error`. Leave it out for a line that is done.

```svelte run
<script lang="ts">
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import circleIcon from '@material-symbols/svg-600/rounded/circle.svg?raw';
  import errorIcon from '@material-symbols/svg-600/rounded/error.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <Trace.Line>
    <Trace.Icon>
      <Icon icon={checkCircleIcon} />
    </Trace.Icon>
    <Trace.Title>Ran pnpm install</Trace.Title>
  </Trace.Line>
  <Trace.Line status="error">
    <Trace.Icon>
      <Icon icon={errorIcon} />
    </Trace.Icon>
    <Trace.Title>Failed to run pnpm lint</Trace.Title>
  </Trace.Line>
  <Trace.Line status="running">
    <Trace.Icon>
      <Spinner />
    </Trace.Icon>
    <Trace.Title>Running pnpm build</Trace.Title>
  </Trace.Line>
  <Trace.Line status="pending">
    <Trace.Icon>
      <Icon icon={circleIcon} />
    </Trace.Icon>
    <Trace.Title>Run pnpm test</Trace.Title>
  </Trace.Line>
</Trace.Root>
```

## Description

Use `Trace.Description` for a short detail, such as a time or a count.

```svelte run
<script lang="ts">
  import editDocumentIcon from '@material-symbols/svg-600/rounded/edit_document.svg?raw';
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <Trace.Line>
    <Trace.Icon>
      <Icon icon={editDocumentIcon} />
    </Trace.Icon>
    <Trace.Title>Edited src/lib/settings/notification-preferences-form.svelte</Trace.Title>
    <Trace.Description class="font-mono">+48 −12</Trace.Description>
  </Trace.Line>
  <Trace.Line>
    <Trace.Icon>
      <Icon icon={terminalIcon} />
    </Trace.Icon>
    <Trace.Title>Ran pnpm test</Trace.Title>
    <Trace.Description>14s</Trace.Description>
  </Trace.Line>
  <Trace.Line>
    <Trace.Icon>
      <Icon icon={searchIcon} />
    </Trace.Icon>
    <Trace.Title>Searched for useSearch</Trace.Title>
    <Trace.Description>8 results</Trace.Description>
  </Trace.Line>
</Trace.Root>
```

## Collapsible

```svelte run
<script lang="ts">
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const output = '$ node --version\nv24.18.0';
</script>

<div class="w-full max-w-sm">
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <Icon icon={terminalIcon} />
        </Trace.Icon>
        <Trace.Title>Ran node --version</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={output} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</div>
```

## Open

Bind `open`, or set it to show a line opened at the start.

```svelte run
<script lang="ts">
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  let open = $state(false);

  const nodeOutput = '$ node --version\nv24.18.0';
  const pnpmOutput = '$ pnpm --version\n10.33.4';
</script>

<div class="flex w-full max-w-sm flex-col items-start gap-4">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <Icon icon={terminalIcon} />
        </Trace.Icon>
        <Trace.Title>Ran node --version</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={nodeOutput} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Trace.Collapsible bind:open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <Icon icon={terminalIcon} />
        </Trace.Icon>
        <Trace.Title>Ran pnpm --version</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={pnpmOutput} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Button variant="outlined" size="sm" onclick={() => (open = !open)}>
    {open ? 'Hide' : 'Show'} the pnpm output
  </Button>
</div>
```

## Link

Put a line in a link to open another page.

```svelte run
<script lang="ts">
  import arrowOutwardIcon from '@material-symbols/svg-600/rounded/arrow_outward.svg?raw';
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import languageIcon from '@material-symbols/svg-600/rounded/language.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <a href="#link">
    <Trace.Line>
      <Trace.Icon>
        <Icon icon={descriptionIcon} />
      </Trace.Icon>
      <Trace.Title>Read src/lib/docs.ts</Trace.Title>
      <Trace.Icon>
        <Icon icon={chevronRightIcon} class="rtl:-scale-x-100" />
      </Trace.Icon>
    </Trace.Line>
  </a>
  <a href="https://docs.astro.build/en/install-and-setup/" target="_blank" rel="noreferrer">
    <Trace.Line>
      <Trace.Icon>
        <Icon icon={languageIcon} />
      </Trace.Icon>
      <Trace.Title>
        Install Astro | docs.astro.build
        <span class="sr-only">(opens in a new tab)</span>
      </Trace.Title>
      <Trace.Icon>
        <Icon icon={arrowOutwardIcon} />
      </Trace.Icon>
    </Trace.Line>
  </a>
</Trace.Root>
```

## Dialog

```svelte run
<script lang="ts">
  import arrowOutwardIcon from '@material-symbols/svg-600/rounded/arrow_outward.svg?raw';
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import languageIcon from '@material-symbols/svg-600/rounded/language.svg?raw';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const results = [
    {
      title: 'Caching build outputs',
      url: 'https://vite.dev/guide/build',
    },
    {
      title: 'Image optimization reference',
      url: 'https://svelte.dev/docs/kit/images',
    },
    {
      title: 'HTTP caching',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching',
    },
  ];
</script>

<Trace.Root class="max-w-sm">
  <Dialog.Root>
    <Dialog.Trigger>
      <Trace.Line>
        <Trace.Icon>
          <Icon icon={languageIcon} />
        </Trace.Icon>
        <Trace.Title>Searched the web for cache keys</Trace.Title>
        <Trace.Icon>
          <Icon icon={chevronRightIcon} class="rtl:-scale-x-100" />
        </Trace.Icon>
      </Trace.Line>
    </Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Header>
        <Dialog.Title>Searched the web for cache keys</Dialog.Title>
        <Dialog.Description>Three results were used in the response.</Dialog.Description>
      </Dialog.Header>
      <Trace.Root>
        {#each results as result, index (index)}
          <a href={result.url} target="_blank" rel="noreferrer">
            <Trace.Line>
              <Trace.Icon>
                <Icon icon={languageIcon} />
              </Trace.Icon>
              <Trace.Title>
                {result.title}
                <span class="sr-only">(opens in a new tab)</span>
              </Trace.Title>
              <Trace.Icon>
                <Icon icon={arrowOutwardIcon} />
              </Trace.Icon>
            </Trace.Line>
          </a>
        {/each}
      </Trace.Root>
    </Dialog.Content>
  </Dialog.Root>
</Trace.Root>
```

## Sheet

```svelte run
<script lang="ts">
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import folderIcon from '@material-symbols/svg-600/rounded/folder.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sheet from '#lib/components/ui/sheet/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <Sheet.Root>
    <Sheet.Trigger>
      <Trace.Line>
        <Trace.Icon>
          <Icon icon={folderIcon} />
        </Trace.Icon>
        <Trace.Title>Explored 4 files</Trace.Title>
        <Trace.Icon>
          <Icon icon={chevronRightIcon} class="rtl:-scale-x-100" />
        </Trace.Icon>
      </Trace.Line>
    </Sheet.Trigger>
    <Sheet.Content>
      <Sheet.Header>
        <Sheet.Title>Explored 4 files</Sheet.Title>
        <Sheet.Description>Files read while preparing the response.</Sheet.Description>
      </Sheet.Header>
      <ul class="flex flex-col gap-2 px-6 font-mono type-body-sm">
        <li>src/lib/docs.ts</li>
        <li>apps/v4/lib/components.ts</li>
        <li>apps/v4/next.config.mjs</li>
        <li>apps/v4/package.json</li>
      </ul>
    </Sheet.Content>
  </Sheet.Root>
</Trace.Root>
```

## Group

A trace can hold other traces.

```svelte run
<script lang="ts">
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <Trace.Line>
    <Trace.Icon>
      <Icon icon={searchIcon} />
    </Trace.Icon>
    <Trace.Title>Searched for minimumReleaseAge</Trace.Title>
  </Trace.Line>
  <Trace.Line>
    <Trace.Icon>
      <Icon icon={descriptionIcon} />
    </Trace.Icon>
    <Trace.Title>Read pnpm-workspace.yaml</Trace.Title>
  </Trace.Line>
  <Trace.Line>
    <Trace.Icon>
      <Icon icon={terminalIcon} />
    </Trace.Icon>
    <Trace.Title>Ran pnpm install</Trace.Title>
  </Trace.Line>
</Trace.Root>
```

## Sources

```svelte run
<script lang="ts">
  import arrowOutwardIcon from '@material-symbols/svg-600/rounded/arrow_outward.svg?raw';
  import languageIcon from '@material-symbols/svg-600/rounded/language.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const sources = [
    {
      title: 'Install Astro | docs.astro.build',
      href: 'https://docs.astro.build/en/install-and-setup/',
    },
    {
      title: 'create-astro | npmjs.com',
      href: 'https://www.npmjs.com/package/create-astro',
    },
    {
      title: 'Settings: minimumReleaseAge | pnpm.io',
      href: 'https://pnpm.io/settings#minimumreleaseage',
    },
  ];
</script>

<div class="w-full max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <Icon icon={languageIcon} />
        </Trace.Icon>
        <Trace.Title>Used {sources.length} sources</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        {#each sources as source, index (index)}
          <a href={source.href} target="_blank" rel="noreferrer">
            <Trace.Line>
              <Trace.Icon>
                <Icon icon={languageIcon} />
              </Trace.Icon>
              <Trace.Title>
                {source.title}
                <span class="sr-only">(opens in a new tab)</span>
              </Trace.Title>
              <Trace.Icon>
                <Icon icon={arrowOutwardIcon} />
              </Trace.Icon>
            </Trace.Line>
          </a>
        {/each}
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</div>
```

## Steps

```svelte run
<script lang="ts">
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<div class="w-full max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="running">
        <Trace.Title>Looking into the slow deploy</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        <Trace.Collapsible>
          <Trace.CollapsibleTrigger>
            <Trace.Line>
              <Trace.Icon>
                <Icon icon={searchIcon} />
              </Trace.Icon>
              <Trace.Title>Searched for the checkout build log</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent class="flex flex-wrap gap-1.5">
            <Badge variant="tonal">developer.mozilla.org</Badge>
            <Badge variant="tonal">github.com</Badge>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
        <a href="#steps">
          <Trace.Line>
            <Trace.Icon>
              <Icon icon={descriptionIcon} />
            </Trace.Icon>
            <Trace.Title>Read the last twelve deploys</Trace.Title>
            <Trace.Icon>
              <Icon icon={chevronRightIcon} class="rtl:-scale-x-100" />
            </Trace.Icon>
          </Trace.Line>
        </a>
        <Trace.Collapsible>
          <Trace.CollapsibleTrigger>
            <Trace.Line status="running">
              <Trace.Icon>
                <Icon icon={searchIcon} />
              </Trace.Icon>
              <Trace.Title>Searching for the cache key</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>
            <CodeBlock.Root size="sm">
              <CodeBlock.Content wrap class="max-h-64" code="cache key image optimization" />
            </CodeBlock.Root>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</div>
```

## Commit

```svelte run
<script lang="ts">
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import commitIcon from '@material-symbols/svg-600/rounded/commit.svg?raw';
  import editDocumentIcon from '@material-symbols/svg-600/rounded/edit_document.svg?raw';
  import noteAddIcon from '@material-symbols/svg-600/rounded/note_add.svg?raw';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sheet from '#lib/components/ui/sheet/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const files = [
    {
      path: 'src/routes/login/+page.svelte',
      added: false,
      additions: 2,
      deletions: 2,
      diff: `@@ -14,7 +14,7 @@ export default async function LoginPage({
   searchParams,
 }) {
   const { next } = await searchParams
-  const redirectTo =
-    next && next.startsWith("/") ? next : "/"
+  const redirectTo = safeRedirect(next)
+
   return <LoginForm redirectTo={redirectTo} />
 }`,
    },
    {
      path: 'lib/auth/redirect.ts',
      added: true,
      additions: 7,
      deletions: 0,
      diff: `@@ -0,0 +1,7 @@
+export function safeRedirect(next: string | undefined) {
+  if (!next || !next.startsWith("/") || next.startsWith("//")) {
+    return "/"
+  }
+
+  return next
+}`,
    },
  ];

  function getVariant(line: string) {
    if (line.startsWith('+')) {
      return 'added';
    }

    if (line.startsWith('-')) {
      return 'removed';
    }

    return 'default';
  }
</script>

{#snippet diffLines(diff: string)}
  {#each diff.split('\n') as line, index (index)}
    {#if line.startsWith('@@')}
      <CodeBlock.Line class="text-on-surface-variant">{line}</CodeBlock.Line>
    {:else}
      <CodeBlock.Line variant={getVariant(line)}>{line.slice(1)}</CodeBlock.Line>
    {/if}
  {/each}
{/snippet}

<Trace.Root class="max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <Icon icon={commitIcon} />
        </Trace.Icon>
        <Trace.Title>Committed a1b2c3: Fix the login redirect</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        {#each files as file (file.path)}
          <Sheet.Root>
            <Sheet.Trigger>
              <Trace.Line>
                <Trace.Icon>
                  {#if file.added}
                    <Icon icon={noteAddIcon} />
                  {:else}
                    <Icon icon={editDocumentIcon} />
                  {/if}
                </Trace.Icon>
                <Trace.Title>
                  {file.added ? 'Added' : 'Edited'}
                  {file.path}
                </Trace.Title>
                <Trace.Description class="font-mono">
                  +{file.additions} −{file.deletions}
                </Trace.Description>
                <Trace.Icon>
                  <Icon icon={chevronRightIcon} class="rtl:-scale-x-100" />
                </Trace.Icon>
              </Trace.Line>
            </Sheet.Trigger>
            <Sheet.Content>
              <Sheet.Header>
                <Sheet.Title class="font-mono">{file.path}</Sheet.Title>
                <Sheet.Description>
                  {file.additions} additions, {file.deletions} deletions
                </Sheet.Description>
              </Sheet.Header>
              <CodeBlock.Root class="mx-6 mb-6 w-auto">
                <CodeBlock.Content>
                  {@render diffLines(file.diff)}
                </CodeBlock.Content>
              </CodeBlock.Root>
            </Sheet.Content>
          </Sheet.Root>
        {/each}
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Turn

Put all the work of one reply behind a single line.

```svelte run
<script lang="ts">
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import neurologyIcon from '@material-symbols/svg-600/rounded/neurology.svg?raw';
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<div class="w-full max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="error">
        <Trace.Title>Worked for 2m 4s, 1 command failed</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent class="flex flex-col gap-2">
      <Trace.Root>
        <Trace.Collapsible>
          <Trace.CollapsibleTrigger>
            <Trace.Line>
              <Trace.Icon>
                <Icon icon={neurologyIcon} />
              </Trace.Icon>
              <Trace.Title>Thought</Trace.Title>
              <Trace.Description>12s</Trace.Description>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent class="whitespace-pre-wrap">
            I should check which package managers are installed before I scaffold anything.
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
        <Trace.Collapsible open>
          <Trace.CollapsibleTrigger>
            <Trace.Line status="error">
              <Trace.Icon>
                <Icon icon={terminalIcon} />
              </Trace.Icon>
              <Trace.Title>Ran 2 commands, 1 failed</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>
            <Trace.Root>
              <Trace.Line>
                <Trace.Icon>
                  <Icon icon={terminalIcon} />
                </Trace.Icon>
                <Trace.Title>Ran node --version</Trace.Title>
              </Trace.Line>
              <Trace.Collapsible>
                <Trace.CollapsibleTrigger>
                  <Trace.Line status="error">
                    <Trace.Icon>
                      <Icon icon={terminalIcon} />
                    </Trace.Icon>
                    <Trace.Title>Failed to run pnpm --version</Trace.Title>
                  </Trace.Line>
                </Trace.CollapsibleTrigger>
                <Trace.CollapsibleContent>
                  <CodeBlock.Root size="sm" variant="error">
                    <CodeBlock.Content wrap class="max-h-64" code="command not found: pnpm" />
                  </CodeBlock.Root>
                </Trace.CollapsibleContent>
              </Trace.Collapsible>
            </Trace.Root>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
      </Trace.Root>
      <p>Node is installed and pnpm is not. Reading the docs config.</p>
      <Trace.Root>
        <a href="#turn">
          <Trace.Line>
            <Trace.Icon>
              <Icon icon={descriptionIcon} />
            </Trace.Icon>
            <Trace.Title>Read src/lib/docs.ts</Trace.Title>
            <Trace.Icon>
              <Icon icon={chevronRightIcon} class="rtl:-scale-x-100" />
            </Trace.Icon>
          </Trace.Line>
        </a>
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</div>
```

## Thinking

Keep the reasoning open while it streams, and close it when the answer starts.

```svelte run
<script lang="ts">
  import neurologyIcon from '@material-symbols/svg-600/rounded/neurology.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const reasoning =
    'The build log shows install and compile finish in under a minute. Image optimization takes almost four, and it reruns on every deploy because the cache key includes the commit hash.';

  let length = $state(reasoning.length);
  const running = $derived(length < reasoning.length);

  // Open while the reasoning streams, unless the reader has made a choice.
  let choice = $state<boolean>();

  async function replay() {
    choice = undefined;
    for (length = 0; length < reasoning.length; length += 3) {
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
  }
</script>

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>Why is the checkout deploy so slow?</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <Trace.Root>
        <Trace.Collapsible bind:open={() => choice ?? running, (open) => (choice = open)}>
          <Trace.CollapsibleTrigger>
            <Trace.Line status={running ? 'running' : undefined}>
              <Trace.Icon><Icon icon={neurologyIcon} /></Trace.Icon>
              <Trace.Title>{running ? 'Thinking' : 'Thought for 5s'}</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>{reasoning.slice(0, length)}</Trace.CollapsibleContent>
        </Trace.Collapsible>
      </Trace.Root>
      {#if !running}
        <p>
          Image optimization is the bottleneck. Key its cache on the lockfile and the image
          directory instead of the commit hash.
        </p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if !running}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

## Tool calls

```svelte run
<script lang="ts">
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const calls = [
    { command: 'node --version', output: 'v24.18.0' },
    { command: 'npm --version', output: '11.6.2' },
    { command: 'pnpm --version', output: 'command not found: pnpm', failed: true },
  ];

  // How many calls have finished.
  let done = $state(calls.length);

  async function replay() {
    for (done = 0; done < calls.length; done += 1) {
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }
  }
</script>

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>Which package managers are installed?</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <Trace.Root>
        {#each calls.slice(0, done + 1) as { command, output, failed }, index (command)}
          {#if index === done}
            <Trace.Line status="running">
              <Trace.Icon><Icon icon={terminalIcon} /></Trace.Icon>
              <Trace.Title>Running {command}</Trace.Title>
            </Trace.Line>
          {:else}
            <Trace.Collapsible>
              <Trace.CollapsibleTrigger>
                <Trace.Line status={failed ? 'error' : undefined}>
                  <Trace.Icon><Icon icon={terminalIcon} /></Trace.Icon>
                  <Trace.Title>{failed ? 'Failed to run' : 'Ran'} {command}</Trace.Title>
                </Trace.Line>
              </Trace.CollapsibleTrigger>
              <Trace.CollapsibleContent>
                <CodeBlock.Root size="sm">
                  <CodeBlock.Content wrap class="max-h-64" code={output} />
                </CodeBlock.Root>
              </Trace.CollapsibleContent>
            </Trace.Collapsible>
          {/if}
        {/each}
      </Trace.Root>
      {#if done === calls.length}
        <p>Node 24 and npm 11 are installed. pnpm is not.</p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if done === calls.length}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```
