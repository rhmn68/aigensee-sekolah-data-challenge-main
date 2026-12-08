import { defineConfig, mergeConfig, type Plugin } from 'vite';
import baseConfig from './vite.config';

/**
 * Build offline: hasilnya bisa dibuka dengan klik dua kali index.html (file://),
 * tanpa web server.
 *
 * Browser memblokir <script type="module"> dan permintaan "crossorigin" dari file://,
 * jadi build ini:
 * - membundel JS sebagai satu skrip IIFE biasa (bukan ES module),
 * - menghapus type="module" dan crossorigin dari index.html, memakai defer,
 * - menyisipkan font langsung ke CSS (font dari file:// diblokir sebagai cross-origin).
 * Gambar dan audio tetap file terpisah; keduanya boleh dimuat dari file://.
 */
const classicScriptHtml = (): Plugin => ({
  name: 'offline-classic-script',
  enforce: 'post',
  transformIndexHtml(html) {
    return html
      .replace(/<script type="module" crossorigin/g, '<script defer')
      .replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"')
      .replace(/<link rel="modulepreload"[^>]*>\s*/g, '');
  },
});

export default mergeConfig(
  baseConfig,
  defineConfig({
    plugins: [classicScriptHtml()],
    build: {
      outDir: 'dist-offline',
      modulePreload: false,
      assetsInlineLimit: (filePath) => (/\.(otf|ttf|woff2?)$/i.test(filePath) ? true : undefined),
      rollupOptions: {
        output: {
          format: 'iife',
          inlineDynamicImports: true,
        },
      },
    },
  }),
);
