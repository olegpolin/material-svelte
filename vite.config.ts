import { external_links } from '@mdsvex/plugin-external-links';
import { toc } from '@mdsvex/plugin-toc';
import { anchors } from '@mdsvex/plugin-anchors';
import { mdsvex } from 'mdsvex';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    mdsvex({
      extensions: ['.md'],
      templates: { default: '#lib/components/docs-page.svelte' },
      heading_ids: true,
      plugins: [
        anchors({ attrs: { class: 'no-underline' } }),
        external_links({ target: '_blank' }),
        toc(),
      ],
    }),
    tailwindcss(),
    sveltekit({
      compilerOptions: {
        // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
      },

      // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
      // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
      // See https://svelte.dev/docs/kit/adapters for more information about adapters.
      adapter: adapter(),

      prerender: {
        // Placeholder links in demos use `##`, so they do not scroll to the top.
        handleMissingId: ({ id, message }) => {
          if (id !== '#') throw new Error(message);
        },
      },
    }),
  ],
});
