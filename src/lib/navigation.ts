const pages = import.meta.glob<{ title: string; description: string }>(
  ['/src/routes/docs/components/*/+page.md', '/src/routes/docs/ai-elements/*/+page.md'],
  { query: '?metadata', import: 'metadata', eager: true },
);

const pagesIn = (section: string) =>
  Object.entries(pages)
    .filter(([path]) => path.startsWith(`/src/routes/docs/${section}/`))
    .map(([path, { title, description }]) => ({
      title,
      description,
      href: path.replace('/src/routes', '').replace('/+page.md', ''),
    }))
    .sort((a, b) => a.title.localeCompare(b.title, 'en'));

export const components = pagesIn('components');
export const aiElements = pagesIn('ai-elements');

export const mainNav = [
  { title: 'Docs', href: '/docs' },
  { title: 'Components', href: '/docs/components' },
  { title: 'Styles', href: '/styles' },
  { title: 'Blocks', href: '/blocks' },
  { title: 'Charts', href: '/charts' },
];

export const docsNav = [
  {
    title: 'Get started',
    items: [
      { title: 'Introduction', href: '/docs' },
      { title: 'Installation', href: '/docs/installation' },
      { title: 'Theming', href: '/docs/theming' },
      { title: 'Dark Mode', href: '/docs/dark-mode' },
      { title: 'RTL', href: '/docs/rtl' },
      { title: 'CLI', href: '/docs/cli' },
      { title: 'Components', href: '/docs/components' },
    ],
  },
  { title: 'Components', items: components },
  { title: 'AI Elements', items: aiElements },
];

/** Every page once, for the search and the mobile menu. */
export const allPages = [
  docsNav[0],
  { title: 'Pages', items: mainNav.filter(({ href }) => !href.startsWith('/docs')) },
  ...docsNav.slice(1),
];
