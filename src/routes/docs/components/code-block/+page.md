---
title: Code Block
description: Displays code, terminal output and diffs with an optional header, line numbers and a copy button.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import codeIcon from '@material-symbols/svg-600/rounded/code.svg?raw';
  import downloadIcon from '@material-symbols/svg-600/rounded/download.svg?raw';
  import wrapTextIcon from '@material-symbols/svg-600/rounded/wrap_text.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const code = `import { json } from '@sveltejs/kit';
import { db, slugify } from '#lib/server/db.js';

export async function POST({ request }) {
  const { title, body } = await request.json();

  const post = await db.post.create({
    slug: slugify(title),
    title,
    body
  });

  return json(post, { status: 201 });
}`;

  function download(value: string, filename: string) {
    const url = URL.createObjectURL(new Blob([value], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  let wrap = $state(false);

  const lines = useHighlightedCode(
    () => code,
    () => 'ts',
  );
</script>

<div class="w-full max-w-lg">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>
        <Icon icon={codeIcon} />
        api/posts/+server.ts
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <Button
          variant="text"
          size="icon-xs"
          aria-label="Wrap lines"
          aria-pressed={wrap}
          class="aria-pressed:text-on-surface"
          onclick={() => (wrap = !wrap)}
        >
          <Icon icon={wrapTextIcon} />
        </Button>
        <Button
          variant="text"
          size="icon-xs"
          aria-label="Download"
          onclick={() => download(code, '+server.ts')}
        >
          <Icon icon={downloadIcon} />
        </Button>
        <CodeBlock.CopyButton value={code} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content {wrap} lineNumbers>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line
          variant={index >= 6 && index <= 10 ? 'highlighted' : 'default'}
          code={line}
        />
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

## Installation

<InstallCommand name="code-block" />

## Usage

Pass plain text to `code`, or render one `CodeBlock.Line` for each line.

```svelte
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
</script>

<CodeBlock.Root>
  <CodeBlock.Header>
    <CodeBlock.Title>Terminal</CodeBlock.Title>
    <CodeBlock.Actions>
      <CodeBlock.CopyButton value={code} />
    </CodeBlock.Actions>
  </CodeBlock.Header>
  <CodeBlock.Content {code} />
</CodeBlock.Root>
```

## Basic

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const output = `$ pnpm build
> vite build

✓ 312 modules transformed.
dist/index.html           0.46 kB
dist/assets/index.css    18.20 kB
dist/assets/index.js     61.75 kB
✓ built in 1.42s`;
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Content code={output} />
  </CodeBlock.Root>
</div>
```

## Header

```svelte run
<script lang="ts">
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const command = 'pnpm add bits-ui tailwind-variants';

  const output = `$ ${command}
Packages: +14
Progress: resolved 412, reused 398, downloaded 14, added 14, done
Done in 2.8s using pnpm v10.18.0`;
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>
        <Icon icon={terminalIcon} />
        Terminal
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={command} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content code={output} />
  </CodeBlock.Root>
</div>
```

## Actions

```svelte run
<script lang="ts">
  import downloadIcon from '@material-symbols/svg-600/rounded/download.svg?raw';
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import wrapTextIcon from '@material-symbols/svg-600/rounded/wrap_text.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const output = `$ pnpm lint
src/lib/messages.ts
  18:22  error  'messages' is possibly 'undefined'. Add a guard before calling map  @typescript-eslint/no-unsafe-call
  42:7   warning  'scrollToBottom' is assigned but never used  no-unused-vars

✖ 2 problems (1 error, 1 warning)`;

  function download(value: string, filename: string) {
    const url = URL.createObjectURL(new Blob([value], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  let wrap = $state(true);
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>
        <Icon icon={terminalIcon} />
        Terminal
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <Button
          variant="text"
          size="icon-xs"
          aria-label="Wrap lines"
          aria-pressed={wrap}
          class="aria-pressed:text-on-surface"
          onclick={() => (wrap = !wrap)}
        >
          <Icon icon={wrapTextIcon} />
        </Button>
        <Button
          variant="text"
          size="icon-xs"
          aria-label="Download"
          onclick={() => download(output, 'lint.log')}
        >
          <Icon icon={downloadIcon} />
        </Button>
        <CodeBlock.CopyButton value={output} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content {wrap} code={output} />
  </CodeBlock.Root>
</div>
```

## Floating actions

Put `CodeBlock.Actions` directly in the root to show it over the code, on hover or focus.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const output = `$ pnpm add bits-ui tailwind-variants
Progress: resolved 412, reused 398, downloaded 14, added 14, done
dependencies:
+ bits-ui 2.14.4
+ tailwind-variants 3.2.2
Done in 2.8s using pnpm v10.18.0`;
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Actions>
      <CodeBlock.CopyButton value={output} />
    </CodeBlock.Actions>
    <CodeBlock.Content code={output} />
  </CodeBlock.Root>
</div>
```

## Line numbers

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const code = `{
  "name": "chat",
  "private": true,
  "scripts": {
    "dev": "vite dev",
    "build": "vite build"
  }
}`;
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Content lineNumbers {code} />
  </CodeBlock.Root>
</div>
```

## Start line

Set `startLine` when the code is a part of a longer file.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const code = `  const total = items.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  if (total >= FREE_SHIPPING) {
    return { total, shipping: 0 };
  }

  return { total, shipping: 5 };
}`;

  const lines = useHighlightedCode(
    () => code,
    () => 'ts',
  );
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>checkout.ts</CodeBlock.Title>
    </CodeBlock.Header>
    <CodeBlock.Content lineNumbers startLine={42}>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

## Wrap

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const output = `Error: The upload of holiday-video.mov failed. The file is 2.4 GB and the limit for this folder is 2 GB. Remove some files or move the folder to a larger drive and try again.`;
</script>

<div class="flex w-full max-w-md flex-col gap-4">
  <CodeBlock.Root>
    <CodeBlock.Content code={output} />
  </CodeBlock.Root>
  <CodeBlock.Root>
    <CodeBlock.Content wrap code={output} />
  </CodeBlock.Root>
</div>
```

## Highlighted lines

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const code = `export default defineConfig({
  server: {
    port: 5173,
    strictPort: true,
  },
  plugins: [tailwindcss(), sveltekit()],
});`;

  const highlighted = [2, 3];
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Content lineNumbers>
      {#each code.split('\n') as line, index (index)}
        <CodeBlock.Line variant={highlighted.includes(index) ? 'highlighted' : 'default'}>
          {line}
        </CodeBlock.Line>
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

## Diff

Set `variant` on a line to `added` or `removed`.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const patch = ` export function greet(name: string) {
-  return 'Hello, ' + name;
+  const hour = new Date().getHours();
+  const greeting = hour < 12 ? 'Good morning' : 'Hello';
+  return greeting + ', ' + name + '!';
 }`;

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

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>greeting.ts</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={patch} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content>
      {#each patch.split('\n') as line, index (index)}
        <CodeBlock.Line variant={getVariant(line)}>{line.slice(1)}</CodeBlock.Line>
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

## Height

Limit the height with a class. The code scrolls inside.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const logs = Array.from(
    { length: 40 },
    (_, index) =>
      `[${String(index + 1).padStart(2, '0')}] GET /api/chat 200 in ${12 + ((index * 7) % 40)}ms`,
  ).join('\n');
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>Logs</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={logs} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content class="max-h-48 scroll-fade-y" code={logs} />
  </CodeBlock.Root>
</div>
```

## Show more

```svelte run
<script lang="ts">
  import expandIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const code = `type Todo = { id: string; title: string; done: boolean };

export class TodoList {
  items = $state<Todo[]>([]);
  filter = $state<'all' | 'open' | 'done'>('all');

  visible = $derived(
    this.items.filter((todo) => {
      if (this.filter === 'open') return !todo.done;
      if (this.filter === 'done') return todo.done;
      return true;
    })
  );

  add(title: string) {
    this.items.push({ id: crypto.randomUUID(), title, done: false });
  }

  toggle(id: string) {
    const todo = this.items.find((item) => item.id === id);
    if (todo) todo.done = !todo.done;
  }

  remove(id: string) {
    this.items = this.items.filter((todo) => todo.id !== id);
  }

  clear() {
    this.items = this.items.filter((todo) => !todo.done);
  }
}`;

  const id = $props.id();

  let expanded = $state(false);

  const lines = useHighlightedCode(
    () => code,
    () => 'ts',
  );
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>todo-list.svelte.ts</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={code} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content
      {id}
      lineNumbers
      class={expanded ? undefined : 'max-h-64 scroll-fade-y overflow-y-hidden'}
    >
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
    <CodeBlock.Footer class="justify-center">
      <Button
        variant="text"
        size="xs"
        aria-expanded={expanded}
        aria-controls={id}
        onclick={() => (expanded = !expanded)}
      >
        <Icon
          icon={expandIcon}
          class="transition-transform spring-fast in-aria-expanded:rotate-180"
        />
        {expanded ? 'Show less' : 'Show more'}
      </Button>
    </CodeBlock.Footer>
  </CodeBlock.Root>
</div>
```

## Show more with scroll

```svelte run
<script lang="ts">
  import expandIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const code = `type Todo = { id: string; title: string; done: boolean };

export class TodoList {
  items = $state<Todo[]>([]);
  filter = $state<'all' | 'open' | 'done'>('all');

  visible = $derived(
    this.items.filter((todo) => {
      if (this.filter === 'open') return !todo.done;
      if (this.filter === 'done') return todo.done;
      return true;
    })
  );

  add(title: string) {
    this.items.push({ id: crypto.randomUUID(), title, done: false });
  }

  toggle(id: string) {
    const todo = this.items.find((item) => item.id === id);
    if (todo) todo.done = !todo.done;
  }

  remove(id: string) {
    this.items = this.items.filter((todo) => todo.id !== id);
  }

  clear() {
    this.items = this.items.filter((todo) => !todo.done);
  }
}`;

  const id = $props.id();

  let expanded = $state(false);
  let content = $state<HTMLElement | null>(null);

  const lines = useHighlightedCode(
    () => code,
    () => 'ts',
  );

  function toggle() {
    expanded = !expanded;
    content?.scrollTo({ top: 0 });
  }
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>todo-list.svelte.ts</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={code} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content
      bind:ref={content}
      {id}
      lineNumbers
      class={expanded ? 'max-h-96 scroll-fade-y' : 'max-h-64 scroll-fade-y overflow-y-hidden'}
    >
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
    <CodeBlock.Footer class="justify-center">
      <Button variant="text" size="xs" aria-expanded={expanded} aria-controls={id} onclick={toggle}>
        <Icon
          icon={expandIcon}
          class="transition-transform spring-fast in-aria-expanded:rotate-180"
        />
        {expanded ? 'Show less' : 'Show more'}
      </Button>
    </CodeBlock.Footer>
  </CodeBlock.Root>
</div>
```

## Size

Set `size` to `md` (default) or `sm`.

```svelte run
<script lang="ts">
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const output = `$ pnpm add bits-ui tailwind-variants
Progress: resolved 412, reused 398, downloaded 14, added 14, done
Done in 2.8s using pnpm v10.18.0`;
</script>

<div class="flex w-full max-w-md flex-col gap-4">
  {#each ['md', 'sm'] as const as size (size)}
    <CodeBlock.Root {size}>
      <CodeBlock.Header>
        <CodeBlock.Title>
          <Icon icon={terminalIcon} />
          Terminal
        </CodeBlock.Title>
        <CodeBlock.Actions>
          <CodeBlock.CopyButton value={output} />
        </CodeBlock.Actions>
      </CodeBlock.Header>
      <CodeBlock.Content wrap code={output} />
    </CodeBlock.Root>
  {/each}
</div>
```

## Error

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';

  const error = `TypeError: Cannot read properties of undefined (reading 'map')
    at loadMessages (src/lib/messages.ts:18:22)
    at async load (src/routes/inbox/+page.ts:7:20)`;
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root variant="error">
    <CodeBlock.Header>
      <CodeBlock.Title>Error</CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={error} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content wrap code={error} />
  </CodeBlock.Root>
</div>
```

## In a trace

```svelte run
<script lang="ts">
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const output = `$ node --version
v24.18.0`;

  const error = `$ pnpm dev
Error: listen EADDRINUSE: address already in use :::3000
    at Server.setupListenHandle [as _listen2] (node:net:1908:16)`;
</script>

<div class="w-full max-w-md">
  <Trace.Root>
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
          <CodeBlock.Content wrap class="max-h-64" code={output} />
        </CodeBlock.Root>
      </Trace.CollapsibleContent>
    </Trace.Collapsible>
    <Trace.Collapsible open>
      <Trace.CollapsibleTrigger>
        <Trace.Line status="error">
          <Trace.Icon>
            <Icon icon={terminalIcon} />
          </Trace.Icon>
          <Trace.Title>Failed to run pnpm dev</Trace.Title>
        </Trace.Line>
      </Trace.CollapsibleTrigger>
      <Trace.CollapsibleContent>
        <CodeBlock.Root size="sm" variant="error">
          <CodeBlock.Content wrap class="max-h-64" code={error} />
        </CodeBlock.Root>
      </Trace.CollapsibleContent>
    </Trace.Collapsible>
  </Trace.Root>
</div>
```

## Tabs

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const files = [
    {
      title: '+page.server.ts',
      language: 'ts',
      code: `import { getPosts } from '#lib/server/posts.js';

export async function load() {
  return { posts: await getPosts() };
}`,
    },
    {
      title: '+page.svelte',
      language: 'svelte',
      code: `<${'script'}>
  let { data } = $props();
</${'script'}>

{#each data.posts as post (post.slug)}
  <a href="/blog/{post.slug}">{post.title}</a>
{/each}`,
    },
    {
      title: '.env',
      language: 'bash',
      code: 'DATABASE_URL="postgres://localhost:5432/blog"',
    },
  ].map((file) => ({
    ...file,
    lines: useHighlightedCode(
      () => file.code,
      () => file.language,
    ),
  }));
</script>

<Tabs.Root value={files[0].title} class="w-full max-w-md">
  <Tabs.List>
    {#each files as file (file.title)}
      <Tabs.Trigger value={file.title}>{file.title}</Tabs.Trigger>
    {/each}
  </Tabs.List>
  {#each files as file (file.title)}
    <Tabs.Content value={file.title}>
      <CodeBlock.Root>
        <CodeBlock.Actions>
          <CodeBlock.CopyButton value={file.code} />
        </CodeBlock.Actions>
        <CodeBlock.Content lineNumbers>
          {#each file.lines.current as line, index (index)}
            <CodeBlock.Line code={line} />
          {/each}
        </CodeBlock.Content>
      </CodeBlock.Root>
    </Tabs.Content>
  {/each}
</Tabs.Root>
```

## In a chat

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const code = `export async function POST({ request }) {
  const { title, body } = await request.json();

  const post = await db.post.create({
    slug: slugify(title),
    title,
    body
  });

  return json(post, { status: 201 });
}`;

  const lines = useHighlightedCode(
    () => code,
    () => 'ts',
  );
</script>

<div class="flex w-full max-w-md flex-col gap-4 type-body-md">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>How do I save a new post?</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-3">
      <p>Add a route handler that writes to the database:</p>
      <CodeBlock.Root>
        <CodeBlock.Header>
          <CodeBlock.Title>posts/+server.ts</CodeBlock.Title>
          <CodeBlock.Actions>
            <CodeBlock.CopyButton value={code} />
          </CodeBlock.Actions>
        </CodeBlock.Header>
        <CodeBlock.Content>
          {#each lines.current as line, index (index)}
            <CodeBlock.Line code={line} />
          {/each}
        </CodeBlock.Content>
      </CodeBlock.Root>
      <p>Send a request to it when the form is submitted.</p>
    </Message.Content>
  </Message.Root>
</div>
```

## Highlighting

`useHighlightedCode` returns the tokens of each line. It shows plain text until the highlighter is ready. The colors come from your theme, so they fit light and dark. Install the hook to use it.

<InstallCommand name="use-highlighted-code" />

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const code = `{
  "location": "San Francisco",
  "temperature": 18,
  "unit": "celsius",
  "conditions": ["fog", "wind"]
}`;

  const lines = useHighlightedCode(
    () => code,
    () => 'json',
  );
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>getWeather output</CodeBlock.Title>
    </CodeBlock.Header>
    <CodeBlock.Content>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

## Languages

Each language loads the first time it is used. Add more in `highlighter.ts`.

```svelte run
<script lang="ts">
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const samples = [
    {
      language: 'css',
      title: 'app.css',
      code: `@import "tailwindcss";

:root {
  --radius: 0.625rem;
}`,
    },
    {
      language: 'python',
      title: 'main.py',
      code: `def greet(name: str) -> str:
    return f"Hello, {name}!"`,
    },
    {
      language: 'text',
      title: 'notes.txt',
      code: 'A language that is not in the list renders as plain text.',
    },
  ];

  const lines = samples.map((sample) =>
    useHighlightedCode(
      () => sample.code,
      () => sample.language,
    ),
  );
</script>

<div class="flex w-full max-w-md flex-col gap-4">
  {#each samples as sample, sampleIndex (sample.language)}
    <CodeBlock.Root>
      <CodeBlock.Header>
        <CodeBlock.Title>{sample.title}</CodeBlock.Title>
      </CodeBlock.Header>
      <CodeBlock.Content>
        {#each lines[sampleIndex].current as line, index (index)}
          <CodeBlock.Line code={line} />
        {/each}
      </CodeBlock.Content>
    </CodeBlock.Root>
  {/each}
</div>
```

## ANSI

Use the language `ansi` for terminal output with colors.

```svelte run
<script lang="ts">
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const output = `$ pnpm test
\x1b[32m✓\x1b[39m src/format.test.ts \x1b[2m(4 tests)\x1b[22m
\x1b[32m✓\x1b[39m src/parse.test.ts \x1b[2m(7 tests)\x1b[22m
\x1b[31m✗\x1b[39m src/stream.test.ts \x1b[2m(3 tests | 1 failed)\x1b[22m

\x1b[31mAssertionError: expected 'hello' to be 'hello world'\x1b[39m

Tests  \x1b[31m1 failed\x1b[39m | \x1b[32m13 passed\x1b[39m (14)`;

  // eslint-disable-next-line no-control-regex
  const plain = output.replace(/\x1b\[[\d;]*m/g, '');

  const lines = useHighlightedCode(
    () => output,
    () => 'ansi',
  );
</script>

<div class="w-full max-w-md">
  <CodeBlock.Root>
    <CodeBlock.Header>
      <CodeBlock.Title>
        <Icon icon={terminalIcon} />
        Terminal
      </CodeBlock.Title>
      <CodeBlock.Actions>
        <CodeBlock.CopyButton value={plain} />
      </CodeBlock.Actions>
    </CodeBlock.Header>
    <CodeBlock.Content wrap>
      {#each lines.current as line, index (index)}
        <CodeBlock.Line code={line} />
      {/each}
    </CodeBlock.Content>
  </CodeBlock.Root>
</div>
```

## Streaming

Only new lines are highlighted while the code grows.

```svelte run
<script lang="ts">
  import replayIcon from '@material-symbols/svg-600/rounded/replay.svg?raw';
  import { onDestroy } from 'svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const blocks: {
    title?: string;
    language: string;
    code: string;
    lineNumbers?: boolean;
    highlight?: number[];
    diff?: boolean;
  }[] = [
    {
      title: 'debounce.ts',
      language: 'ts',
      lineNumbers: true,
      code: `export function debounce(run: () => void, delay = 300) {
  let timeout: number;

  return () => {
    clearTimeout(timeout);
    timeout = setTimeout(run, delay);
  };
}`,
    },
    {
      language: 'bash',
      code: 'pnpm add -D vitest',
    },
    {
      title: 'search.svelte.ts',
      language: 'ts',
      lineNumbers: true,
      diff: true,
      code: ` export class Search {
   query = $state('');
-  onInput = () => this.load();
+  onInput = debounce(() => this.load());

   async load() {
     this.results = await search(this.query);
   }
 }`,
    },
    {
      title: 'posts/+server.ts',
      language: 'ts',
      lineNumbers: true,
      highlight: [3, 4, 5, 6, 7],
      code: `export async function POST({ request }) {
  const { title, body } = await request.json();

  const post = await db.post.create({
    slug: slugify(title),
    title,
    body
  });

  return json(post, { status: 201 });
}`,
    },
    {
      title: '.env.local',
      language: 'bash',
      code: 'DATABASE_URL=postgres://localhost:5432/blog',
    },
  ];

  // Where each block starts in the stream.
  const offsets = blocks.map((_, index) =>
    blocks.slice(0, index).reduce((total, block) => total + block.code.length, 0),
  );
  const total = blocks.reduce((sum, block) => sum + block.code.length, 0);

  let length = $state(total);
  let interval: ReturnType<typeof setInterval> | undefined;

  function replay() {
    clearInterval(interval);
    length = 0;
    interval = setInterval(() => {
      length = Math.min(length + 3, total);

      if (length >= total) {
        clearInterval(interval);
      }
    }, 16);
  }

  onDestroy(() => clearInterval(interval));

  const streamed = blocks.map((block, index) => {
    const code = () => block.code.slice(0, Math.max(0, length - offsets[index]));
    const rows = () => code().split('\n');
    // A diff row starts with +, - or a space. The marker is not part of the code.
    const source = () =>
      block.diff
        ? rows()
            .map((row) => row.slice(1))
            .join('\n')
        : code();
    const lines = useHighlightedCode(source, () => block.language);

    return {
      get rows() {
        return rows();
      },
      get source() {
        return source();
      },
      get lines() {
        return lines.current;
      },
    };
  });

  function getVariant(block: (typeof blocks)[number], rows: string[], index: number) {
    if (block.diff) {
      if (rows[index]?.startsWith('+')) {
        return 'added';
      }

      if (rows[index]?.startsWith('-')) {
        return 'removed';
      }

      return 'default';
    }

    return block.highlight?.includes(index) ? 'highlighted' : 'default';
  }
</script>

<div class="flex w-full max-w-md flex-col gap-4">
  {#each blocks as block, blockIndex (block.code)}
    {#if length > offsets[blockIndex]}
      {const stream = $derived(streamed[blockIndex])}
      <CodeBlock.Root>
        {#if block.title}
          <CodeBlock.Header>
            <CodeBlock.Title>{block.title}</CodeBlock.Title>
            <CodeBlock.Actions>
              <CodeBlock.CopyButton
                value={stream.source}
                disabled={length - offsets[blockIndex] < block.code.length}
              />
            </CodeBlock.Actions>
          </CodeBlock.Header>
        {/if}
        <CodeBlock.Content lineNumbers={block.lineNumbers}>
          {#each stream.lines as line, index (index)}
            <CodeBlock.Line variant={getVariant(block, stream.rows, index)} code={line} />
          {/each}
        </CodeBlock.Content>
      </CodeBlock.Root>
    {/if}
  {/each}
  <Button
    variant="outlined"
    size="sm"
    class="self-start"
    disabled={length < total}
    onclick={replay}
  >
    <Icon icon={replayIcon} />
    Replay
  </Button>
</div>
```

## Markdown

Render the code of a reply as a code block. This example splits the text at its code fences. A Markdown library works the same way: use a `CodeBlock` as its code renderer.

````svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import { useHighlightedCode } from '#lib/hooks/use-highlighted-code.svelte.js';

  const reply = `Keep the last value and update it when the input has been quiet for a moment.

\`\`\`ts
export function debounced<T>(value: () => T, delay = 300) {
  let current = $state(value());

  $effect(() => {
    const next = value();
    const timeout = setTimeout(() => (current = next), delay);
    return () => clearTimeout(timeout);
  });

  return () => current;
}
\`\`\`

Pass the debounced value to your search instead of the raw input.`;

  let length = $state(reply.length);

  // The text before the code, the code with its language, and the text after it.
  const parts = $derived(reply.slice(0, length).split('```'));
  const language = $derived(parts[1]?.split('\n')[0] ?? '');
  const code = $derived(parts[1]?.slice(language.length + 1) ?? '');

  const lines = useHighlightedCode(
    () => code,
    () => language,
  );

  async function replay() {
    for (length = 0; length < reply.length; length += 4) {
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
  }
</script>

<div class="flex min-h-120 w-full max-w-md flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>How do I debounce a search input?</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <p>{parts[0]}</p>
      {#if code}
        <CodeBlock.Root>
          <CodeBlock.Header>
            <CodeBlock.Title>{language}</CodeBlock.Title>
            <CodeBlock.Actions>
              <CodeBlock.CopyButton value={code} disabled={parts.length < 3} />
            </CodeBlock.Actions>
          </CodeBlock.Header>
          <CodeBlock.Content>
            {#each lines.current as line, index (index)}
              <CodeBlock.Line code={line} />
            {/each}
          </CodeBlock.Content>
        </CodeBlock.Root>
      {/if}
      {#if parts[2]}
        <p>{parts[2]}</p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if length >= reply.length}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
````
