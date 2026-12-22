import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

/**
 * Keeps only compact .woff2 sources in KaTeX CSS for the single-file offline build
 * so we don't triple-embed .woff and .ttf fallbacks as base64 data URIs.
 */
function stripLegacyKatexFonts(): Plugin {
  return {
    name: 'strip-legacy-katex-fonts',
    enforce: 'pre',
    transform(code, id) {
      if (id.includes('katex.min.css')) {
        return {
          code: code.replace(
            /,url\([^)]+\.(?:woff|ttf)\)\s*format\("(?:woff|truetype)"\)/g,
            ''
          ),
          map: null,
        };
      }
      return null;
    },
  };
}

/**
 * Inlines the compiled CSS and JS bundle directly into a single self-contained
 * HTML file (public/knowledge-db-offline.html) with zero external dependencies,
 * runnable directly from file:// on desktop and mobile browsers.
 */
function singleFileBundle(): Plugin {
  return {
    name: 'single-file-offline-bundle',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const htmlAsset = bundle['index.html'];
      if (!htmlAsset || htmlAsset.type !== 'asset') {
        throw new Error('Expected index.html asset in bundle.');
      }

      let html =
        typeof htmlAsset.source === 'string'
          ? htmlAsset.source
          : Buffer.from(htmlAsset.source).toString('utf8');

      // Remove external Google Fonts links so opening offline never stalls on network timeouts.
      html = html.replace(
        /\s*<link[^>]+href="https:\/\/fonts\.(?:googleapis|gstatic)\.com[^"]*"[^>]*>\s*/gi,
        '\n'
      );

      // Collect CSS assets and inline them into <head>.
      const cssContents: string[] = [];
      for (const [fileName, item] of Object.entries(bundle)) {
        if (item.type === 'asset' && fileName.endsWith('.css')) {
          const css =
            typeof item.source === 'string'
              ? item.source
              : Buffer.from(item.source).toString('utf8');
          cssContents.push(css.replace(/<\/style/gi, '<\\/style'));
          delete bundle[fileName];
        }
      }
      // Remove external stylesheet <link> tags referencing emitted local CSS assets.
      html = html.replace(/\s*<link[^>]+rel="stylesheet"[^>]*>\s*/gi, '\n');

      // Collect the single entry JS chunk and inline it as a classic script.
      const jsChunks = Object.entries(bundle).filter(
        (entry): entry is [string, Extract<(typeof bundle)[string], { type: 'chunk' }>] =>
          entry[1].type === 'chunk'
      );
      if (jsChunks.length !== 1) {
        throw new Error(
          `Expected exactly 1 JS chunk for single-file build, got ${jsChunks.length}: ${jsChunks
            .map(([name]) => name)
            .join(', ')}`
        );
      }
      const [jsFileName, jsChunk] = jsChunks[0];
      const safeJs = jsChunk.code.replace(/<\/script/gi, '<\\/script');
      delete bundle[jsFileName];

      // Remove module script and modulepreload tags referencing emitted JS assets.
      html = html.replace(/\s*<script[^>]+src="[^"]*"[^>]*><\/script>\s*/gi, '\n');
      html = html.replace(/\s*<link[^>]+rel="modulepreload"[^>]*>\s*/gi, '\n');

      if (cssContents.length > 0) {
        const styleBlock = `<style>\n${cssContents.join('\n')}\n</style>\n`;
        html = html.replace('</head>', () => `${styleBlock}</head>`);
      }

      const offlineMeta = `<meta name="knowledge-db-offline" content="true" />\n`;
      html = html.replace('<head>', () => `<head>\n    ${offlineMeta.trim()}`);

      const scriptBlock =
        `<script>window.__KNOWLEDGE_DB_OFFLINE__ = true;</script>\n` +
        `<script>\n${safeJs}\n</script>\n`;
      html = html.replace('</body>', () => `${scriptBlock}</body>`);

      htmlAsset.source = html;

      // Also copy straight into public/knowledge-db-offline.html for dev & standard builds.
      const outPath = path.resolve(__dirname, 'public/knowledge-db-offline.html');
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, html, 'utf8');
    },
  };
}

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [stripLegacyKatexFonts(), react(), tailwindcss(), singleFileBundle()],
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  define: {
    'import.meta.url': '""',
    'import.meta.resolve': 'undefined',
  },
  build: {
    outDir: 'dist-offline',
    emptyOutDir: true,
    cssCodeSplit: false,
    modulePreload: false,
    assetsInlineLimit: 100 * 1024 * 1024,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        name: 'KnowledgeDB',
      },
    },
  },
});
