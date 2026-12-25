# material-svelte

[Material 3 Expressive](https://m3.material.io) components for Svelte, based on [shadcn-svelte](https://www.shadcn-svelte.com).

**[View the docs](https://material-svelte.flenze.com)**

[![The home page of material-svelte](static/showcase.png)](https://material-svelte.flenze.com)

Not affiliated with Google.

## Use the components

Follow the [installation guide](https://material-svelte.flenze.com/docs/installation), then add components with the shadcn-svelte CLI:

```sh
npx shadcn-svelte@latest add https://material-svelte.flenze.com/r/button.json
```

## Develop

```sh
npm install
npm run dev
```

- **Theme:** the `theme` item in `registry.json`. The site uses it too, in `src/routes/layout.css`, so change both.
- **Components:** `src/lib/registry/ui/<name>`. List every file in `registry.json`.
- **Docs:** `src/routes/docs/components/<name>/+page.md`. A code block marked `svelte run` is shown as a live preview.

Import components from `#lib/components/ui`, the path they have in the projects that install them.

Before you commit, run:

```sh
npm run format
npm run check
npm run build
```

The build also generates the registry in `static/r`. To try it locally, run `npm run dev` and add `http://localhost:5173/r/button.json`.

## License

[MIT](LICENSE)
