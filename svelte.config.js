import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex, escapeSvelte } from 'mdsvex';
import { codeToHtml } from 'shiki';
import { fileURLToPath } from 'node:url';

/** Markdown Pre-Processor */
/** @type {import('mdsvex').MdsvexOptions} */
const mdsvexOptions = {
  extensions: ['.md'],
  remarkPlugins: [],
  // syntax highlighting using [shiki](https://github.com/shikijs/shiki)
  highlight: {
    highlighter: async (code, lang) => {
      const html = escapeSvelte(await codeToHtml(code, { lang: lang || 'text', theme: 'monokai' }));
      return `{@html \`${html}\` }`;
    },
  },
  // provide custom Svelte components inside Markdown
  layout: {
    _: fileURLToPath(new URL('./src/lib/components/mdsvex/mdsvex.svelte', import.meta.url)),
  },
};

/** @type {import('@sveltejs/kit').Config} */
const config = {
  extensions: ['.svelte', '.md'],
  // Consult https://kit.svelte.dev/docs/integrations#preprocessors
  // for more information about preprocessors
  preprocess: [vitePreprocess(), mdsvex(mdsvexOptions)],
  kit: {
    // adapter-auto only supports some environments, see https://kit.svelte.dev/docs/adapter-auto for a list.
    // If your environment is not supported or you settled on a specific environment, switch out the adapter.
    // See https://kit.svelte.dev/docs/adapters for more information about adapters.
    adapter: adapter({ out: process.env.LOCAL_PATH }),
  },
};

export default config;
