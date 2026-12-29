import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import type { EntryGenerator, PageLoad } from './$types';

const blocks = import.meta.glob<{ default: Component }>('/src/lib/registry/blocks/*/+page.svelte');

export const entries: EntryGenerator = () =>
  Object.keys(blocks).map((path) => ({ name: path.split('/').at(-2)! }));

export const load: PageLoad = async ({ params }) => {
  const block = blocks[`/src/lib/registry/blocks/${params.name}/+page.svelte`];
  if (!block) error(404);
  return { Block: (await block()).default };
};
