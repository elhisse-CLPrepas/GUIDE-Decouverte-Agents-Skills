import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { marked } from 'marked';

export default defineConfig({
  base: '/GUIDE-Decouverte-Agents-Skills/',
  plugins: [{
    name: 'guide-markdown',
    transformIndexHtml(html) {
      const source = readFileSync(new URL('./docs/index.md', import.meta.url), 'utf8')
        .replace(/^---[\s\S]*?---\s*/, '')
        .replace(/^# Découvrir les Agent Skills\s*/, '')
        .replace(/<img[^>]*>\s*/, '');
      return html.replace('<!-- GUIDE_CONTENT -->', marked.parse(source));
    }
  }],
  build: { target: 'es2022' }
});
