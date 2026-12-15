import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  // Relative base so the build can be hosted under any path (Pages, GH Pages, S3).
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: {
    // The engine is a file: link — force a single three instance so
    // instanceof checks and the shared BVH worker never split.
    dedupe: ['three'],
  },
  build: {
    chunkSizeWarningLimit: 2500,
    // Inline every asset as a data URI — the whole page ships in ~3 requests.
    assetsInlineLimit: 1024 * 1024,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        // Screenshot-capture page — only emitted with `CAPTURE=1 vite build`
        // (scripts/shoot.mjs shoots it off `vite preview`; prod builds stay clean).
        ...(process.env.CAPTURE
          ? { capture: fileURLToPath(new URL('./capture.html', import.meta.url)) }
          : {}),
      },
    },
  },
});
