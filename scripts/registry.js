// Updates the items in registry.json from the files in src/lib/registry.
// The docs provide the title and description of a component. For other items, write them in registry.json.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = 'src/lib/registry';
const registry = JSON.parse(readFileSync('registry.json', 'utf8'));

/** The registry items that a file imports. */
function imports(path) {
  const specifiers = readFileSync(path, 'utf8').matchAll(
    /(?:from|import)\s*\(?\s*'#lib\/([^']+)'/g,
  );
  return Array.from(specifiers, ([, specifier]) => specifier)
    .filter((specifier) => specifier !== 'utils.js')
    .map((specifier) => {
      const match = specifier.match(/^(?:components\/ui|registry\/(?:lib|hooks))\/([^/.]+)/);
      if (!match)
        throw new Error(`${path} imports #lib/${specifier}, which is not in the registry.`);
      return match[1];
    });
}

function docs(name) {
  const page = readFileSync(`src/routes/docs/components/${name}/+page.md`, 'utf8');
  const field = (key) => page.match(new RegExp(`^${key}: (['"]?)(.+)\\1$`, 'm'))[2];
  return { title: field('title'), description: field('description') };
}

/** An item for every file or folder in a folder of the registry. */
function items(folder, type, fileType = type) {
  const entries = readdirSync(`${root}/${folder}`, { withFileTypes: true });
  const result = entries.map((entry) => {
    const name = entry.name.replace(/(\.svelte)?(\.ts)?$/, '');
    const path = `${root}/${folder}/${entry.name}`;
    const paths = entry.isDirectory()
      ? readdirSync(path, { recursive: true, withFileTypes: true })
          .filter((file) => file.isFile())
          .map((file) => `${file.parentPath}/${file.name}`.replaceAll('\\', '/'))
          .sort()
      : [path];
    const { title, description } =
      folder === 'ui' ? docs(name) : (registry.items.find((item) => item.name === name) ?? {});
    if (!title || !description) {
      throw new Error(`Add ${name} to registry.json with a title and description.`);
    }

    return {
      name,
      type,
      title,
      description,
      registryDependencies: [...new Set(paths.flatMap(imports))]
        .filter((dependency) => dependency !== name)
        .sort()
        .map((dependency) => `local:${dependency}`),
      files: paths.map((path) => ({
        path,
        type: fileType,
        // Blocks are installed as routes.
        ...(folder === 'blocks' && { target: path.replace(`${root}/blocks/`, '') }),
      })),
    };
  });
  return result.sort((a, b) => (a.name < b.name ? -1 : 1));
}

registry.items = [
  registry.items.find((item) => item.name === 'theme'),
  ...items('lib', 'registry:lib'),
  ...items('hooks', 'registry:hook'),
  ...items('ui', 'registry:ui', 'registry:file'),
  ...items('charts', 'registry:block', 'registry:component'),
  ...items('blocks', 'registry:block', 'registry:page'),
];

writeFileSync('registry.json', JSON.stringify(registry, null, 2));
