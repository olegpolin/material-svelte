---
title: Test Results
description: A test run with its suites and failures.
---

```svelte run
<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import codeIcon from '@material-symbols/svg-600/rounded/code.svg?raw';
  import scienceIcon from '@material-symbols/svg-600/rounded/science.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const suites = [
    {
      name: 'cart.test.ts',
      tests: [
        { name: 'adds an item' },
        { name: 'removes an item' },
        { name: 'applies a discount code' },
      ],
    },
    {
      name: 'payment.test.ts',
      tests: [
        { name: 'charges the saved card' },
        {
          name: 'retries a declined card',
          error: 'Expected 2 charge attempts, received 1\n  at src/payment.test.ts:58:22',
        },
      ],
    },
  ];

  let running = $state(false);

  async function replay() {
    running = true;
    await new Promise((resolve) => setTimeout(resolve, 1500));
    running = false;
  }
</script>

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>Run the checkout tests.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <Trace.Root>
        {#if running}
          <Trace.Line status="running">
            <Trace.Icon><Icon icon={scienceIcon} /></Trace.Icon>
            <Trace.Title>Running pnpm test checkout</Trace.Title>
          </Trace.Line>
        {:else}
          <Trace.Collapsible open>
            <Trace.CollapsibleTrigger>
              <Trace.Line status="error">
                <Trace.Icon><Icon icon={scienceIcon} /></Trace.Icon>
                <Trace.Title>Ran 5 tests, 1 failed</Trace.Title>
              </Trace.Line>
            </Trace.CollapsibleTrigger>
            <Trace.CollapsibleContent>
              <Trace.Root>
                {#each suites as { name, tests } (name)}
                  {const failed = $derived(tests.filter((test) => test.error).length)}
                  <Trace.Collapsible open={failed > 0}>
                    <Trace.CollapsibleTrigger>
                      <Trace.Line status={failed ? 'error' : undefined}>
                        <Trace.Icon><Icon icon={codeIcon} /></Trace.Icon>
                        <Trace.Title>
                          {name}, {tests.length} tests{failed ? `, ${failed} failed` : ''}
                        </Trace.Title>
                      </Trace.Line>
                    </Trace.CollapsibleTrigger>
                    <Trace.CollapsibleContent>
                      <Trace.Root>
                        {#each tests as test (test.name)}
                          <Trace.Line status={test.error ? 'error' : undefined}>
                            <Trace.Icon>
                              <Icon icon={test.error ? closeIcon : checkIcon} />
                            </Trace.Icon>
                            <Trace.Title>{test.name}</Trace.Title>
                          </Trace.Line>
                          {#if test.error}
                            <CodeBlock.Root variant="error" size="sm">
                              <CodeBlock.Content wrap code={test.error} />
                            </CodeBlock.Root>
                          {/if}
                        {/each}
                      </Trace.Root>
                    </Trace.CollapsibleContent>
                  </Trace.Collapsible>
                {/each}
              </Trace.Root>
            </Trace.CollapsibleContent>
          </Trace.Collapsible>
        {/if}
      </Trace.Root>
      {#if !running}
        <p>One test failed. The payment client does not retry a declined card.</p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if !running}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

## Installation

Add the [Trace](/docs/components/trace) and [Code Block](/docs/components/code-block) components. The examples also use [Bubble](/docs/components/bubble), [Button](/docs/components/button) and [Message](/docs/components/message).

## Usage

```svelte
<Trace.Root>
  <Trace.Collapsible open={failed > 0}>
    <Trace.CollapsibleTrigger>
      <Trace.Line status={failed > 0 ? 'error' : undefined}>
        <Trace.Icon><Icon icon={scienceIcon} /></Trace.Icon>
        <Trace.Title>Ran {tests.length} tests, {failed} failed</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        {#each tests as test (test.name)}
          <Trace.Line status={test.error ? 'error' : undefined}>
            <Trace.Title>{test.name}</Trace.Title>
          </Trace.Line>
        {/each}
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Suites

Group the tests by file and open the suites that have a failure.

```svelte run
<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import codeIcon from '@material-symbols/svg-600/rounded/code.svg?raw';
  import pendingIcon from '@material-symbols/svg-600/rounded/pending.svg?raw';
  import scienceIcon from '@material-symbols/svg-600/rounded/science.svg?raw';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  type Test = {
    name: string;
    status: 'passed' | 'failed' | 'skipped';
    error?: string;
  };

  const suites: { name: string; tests: Test[] }[] = [
    {
      name: 'auth.test.ts',
      tests: [
        { name: 'logs in with valid credentials', status: 'passed' },
        { name: 'rejects an invalid password', status: 'passed' },
        { name: 'refreshes an expired token', status: 'passed' },
      ],
    },
    {
      name: 'user-api.test.ts',
      tests: [
        { name: 'creates a user', status: 'passed' },
        {
          name: 'updates a user profile',
          status: 'failed',
          error: `Expected status 200, received 500

  at Object.<anonymous> (src/user-api.test.ts:45:12)`,
        },
        { name: 'deletes a user', status: 'skipped' },
      ],
    },
    {
      name: 'db.test.ts',
      tests: [
        { name: 'connects to the database', status: 'passed' },
        {
          name: 'times out a slow query',
          status: 'failed',
          error: `Exceeded timeout of 5000 ms for a test.

  at Object.<anonymous> (src/db.test.ts:22:3)`,
        },
      ],
    },
  ];

  function countTests(tests: Test[]) {
    return {
      total: tests.length,
      failed: tests.filter((test) => test.status === 'failed').length,
      skipped: tests.filter((test) => test.status === 'skipped').length,
    };
  }

  function formatCounts({ total, failed, skipped }: ReturnType<typeof countTests>) {
    return [`${total} tests`, failed > 0 && `${failed} failed`, skipped > 0 && `${skipped} skipped`]
      .filter(Boolean)
      .join(', ');
  }

  const summary = countTests(suites.flatMap((suite) => suite.tests));
</script>

{#snippet testRow(test: Test)}
  {#if test.status === 'failed'}
    <Trace.Collapsible>
      <Trace.CollapsibleTrigger>
        <Trace.Line status="error">
          <Trace.Icon>
            <Icon icon={closeIcon} />
          </Trace.Icon>
          <Trace.Title>{test.name}</Trace.Title>
        </Trace.Line>
      </Trace.CollapsibleTrigger>
      <Trace.CollapsibleContent>
        <CodeBlock.Root size="sm">
          <CodeBlock.Content wrap class="max-h-64" code={test.error ?? ''} />
        </CodeBlock.Root>
      </Trace.CollapsibleContent>
    </Trace.Collapsible>
  {:else}
    <Trace.Line>
      <Trace.Icon>
        {#if test.status === 'skipped'}
          <Icon icon={pendingIcon} />
        {:else}
          <Icon icon={checkIcon} />
        {/if}
      </Trace.Icon>
      <Trace.Title>
        {test.status === 'skipped' ? `Skipped ${test.name}` : test.name}
      </Trace.Title>
    </Trace.Line>
  {/if}
{/snippet}

<Trace.Root class="max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status={summary.failed > 0 ? 'error' : undefined}>
        <Trace.Icon>
          <Icon icon={scienceIcon} />
        </Trace.Icon>
        <Trace.Title>Ran {formatCounts(summary)}</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        {#each suites as suite, suiteIndex (suiteIndex)}
          {const counts = $derived(countTests(suite.tests))}
          <Trace.Collapsible open={counts.failed > 0}>
            <Trace.CollapsibleTrigger>
              <Trace.Line status={counts.failed > 0 ? 'error' : undefined}>
                <Trace.Icon>
                  <Icon icon={codeIcon} />
                </Trace.Icon>
                <Trace.Title>{suite.name}, {formatCounts(counts)}</Trace.Title>
              </Trace.Line>
            </Trace.CollapsibleTrigger>
            <Trace.CollapsibleContent>
              <Trace.Root>
                {#each suite.tests as test, testIndex (testIndex)}
                  {@render testRow(test)}
                {/each}
              </Trace.Root>
            </Trace.CollapsibleContent>
          </Trace.Collapsible>
        {/each}
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```
