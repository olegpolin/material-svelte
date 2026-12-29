import {
  createCssVariablesTheme,
  createHighlighterCore,
  getTokenStyleObject,
  type GrammarState,
  type HighlighterCore,
  type ThemedToken,
} from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

// Add the languages you need. Each one loads the first time it is used.
const languages = {
  bash: () => import('shiki/langs/shellscript.mjs'),
  css: () => import('shiki/langs/css.mjs'),
  diff: () => import('shiki/langs/diff.mjs'),
  html: () => import('shiki/langs/html.mjs'),
  javascript: () => import('shiki/langs/javascript.mjs'),
  json: () => import('shiki/langs/json.mjs'),
  jsx: () => import('shiki/langs/jsx.mjs'),
  markdown: () => import('shiki/langs/markdown.mjs'),
  python: () => import('shiki/langs/python.mjs'),
  sql: () => import('shiki/langs/sql.mjs'),
  svelte: () => import('shiki/langs/svelte.mjs'),
  tsx: () => import('shiki/langs/tsx.mjs'),
  typescript: () => import('shiki/langs/typescript.mjs'),
  yaml: () => import('shiki/langs/yaml.mjs'),
};

const aliases: Record<string, keyof typeof languages> = {
  js: 'javascript',
  md: 'markdown',
  py: 'python',
  sh: 'bash',
  shell: 'bash',
  shellscript: 'bash',
  ts: 'typescript',
  yml: 'yaml',
  zsh: 'bash',
};

// Other hues with the lightness of the primary color, so they fit light and
// dark themes.
const green = 'oklch(from var(--color-primary) l 0.11 150)';
const yellow = 'oklch(from var(--color-primary) l 0.11 85)';
const blue = 'oklch(from var(--color-primary) l 0.11 250)';
const cyan = 'oklch(from var(--color-primary) l 0.09 200)';

// The code colors. They use the color roles, so they follow your theme.
const theme = createCssVariablesTheme({
  name: 'material',
  variableDefaults: {
    foreground: 'currentColor',
    'token-keyword': 'var(--color-primary)',
    'token-string': green,
    'token-string-expression': green,
    'token-constant': 'var(--color-tertiary)',
    'token-function': blue,
    'token-parameter': 'currentColor',
    'token-comment': 'var(--color-on-surface-variant)',
    'token-punctuation': 'var(--color-on-surface-variant)',
    'token-link': 'var(--color-primary)',
    'token-inserted': green,
    'token-deleted': 'var(--color-error)',
    'token-changed': yellow,
    'ansi-black': 'var(--color-on-surface-variant)',
    'ansi-red': 'var(--color-error)',
    'ansi-green': green,
    'ansi-yellow': yellow,
    'ansi-blue': blue,
    'ansi-magenta': 'var(--color-tertiary)',
    'ansi-cyan': cyan,
    'ansi-white': 'var(--color-on-surface)',
    'ansi-bright-black': 'var(--color-on-surface-variant)',
    'ansi-bright-red': 'var(--color-error)',
    'ansi-bright-green': green,
    'ansi-bright-yellow': yellow,
    'ansi-bright-blue': blue,
    'ansi-bright-magenta': 'var(--color-tertiary)',
    'ansi-bright-cyan': cyan,
    'ansi-bright-white': 'var(--color-on-surface)',
  },
});

let highlighter: Promise<HighlighterCore> | undefined;

function getHighlighter() {
  highlighter ??= createHighlighterCore({
    themes: [theme],
    langs: [],
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });

  return highlighter;
}

function getLanguage(language: string) {
  const name = language.toLowerCase();

  if (name === 'ansi') {
    return name;
  }

  if (name in languages) {
    return name as keyof typeof languages;
  }

  return aliases[name] ?? null;
}

// One highlighted token. Render it as a `<span>` with this style.
export type HighlightedToken = {
  content: string;
  style?: string;
};

// A line of plain text, or the highlighted tokens of a line.
export type HighlightedLine = string | HighlightedToken[];

function toHighlightedLine(tokens: ThemedToken[]): HighlightedToken[] {
  return tokens.map((token) => ({
    content: token.content,
    style: Object.entries(getTokenStyleObject(token))
      .map(([property, value]) => `${property}:${value}`)
      .join(';'),
  }));
}

export type Highlighter = NonNullable<Awaited<ReturnType<typeof loadHighlighter>>>;

// Loads a language and returns a highlighter for it, or null for a language
// that is not listed.
export async function loadHighlighter(language: string) {
  const lang = getLanguage(language);

  if (!lang) {
    return null;
  }

  const shiki = await getHighlighter();

  if (lang !== 'ansi' && !shiki.getLoadedLanguages().includes(lang)) {
    await shiki.loadLanguage(languages[lang]);
  }

  return {
    // Returns the tokens of each line, and the grammar state after the last
    // line. Pass that state back to continue where the code left off.
    highlight(code: string, state?: GrammarState) {
      const tokenize = (text: string) =>
        shiki.codeToTokens(text, {
          lang,
          theme: 'material',
          grammarState: state,
        }).tokens;

      // ANSI has no grammar state, so each line is tokenized on its own and
      // gets the same colors whether it arrives in one piece or streams.
      const tokens =
        lang === 'ansi' ? code.split('\n').flatMap((line) => tokenize(line)) : tokenize(code);

      return {
        lines: tokens.map((line) => toHighlightedLine(line)),
        state: shiki.getLastGrammarState(tokens),
      };
    },
  };
}

// Returns the tokens of each line, or null for a language that is not listed.
export async function highlightCode(code: string, language: string) {
  const highlighter = await loadHighlighter(language);

  return highlighter ? highlighter.highlight(code).lines : null;
}
