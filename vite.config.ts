import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

/**
 * Build estándar. El output queda en dist/ con archivos separados (JS+CSS).
 * Se sirve via HTTP (Vercel/Netlify/devtunnel/vite preview) y el host RN lo
 * carga en un WebView con la URL pública.
 */
export default defineConfig({
  plugins: [svelte()],
});
