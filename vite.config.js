import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Seguridad: GitHub Pages no permite configurar encabezados HTTP, así que la política de
 * seguridad de contenido (CSP) y la de referer se inyectan como <meta> en el index.html de producción.
 * Solo en build: en desarrollo Vite necesita scripts inline y websockets para el hot reload.
 * Si agregas un servicio externo nuevo, añade su dominio aquí o el navegador lo bloqueará.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' https://apis.google.com https://www.gstatic.com https://www.google.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https://*.googleusercontent.com https://www.gstatic.com",
  "connect-src 'self' https://*.googleapis.com https://fonts.googleapis.com https://fonts.gstatic.com https://www.google.com",
  "frame-src https://*.firebaseapp.com https://www.google.com https://recaptcha.google.com",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ')

function securityMeta() {
  return {
    name: 'duoswift-security-meta',
    apply: 'build',
    // Justo después de <meta charset>: la CSP solo protege lo que aparece después de ella
    transformIndexHtml(html) {
      const metas =
        `\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />` +
        '\n    <meta name="referrer" content="strict-origin-when-cross-origin" />'
      return html.replace(/(<meta charset="UTF-8" \/>)/i, `$1${metas}`)
    },
  }
}

export default defineConfig({
  plugins: [react(), securityMeta()],
  // En GitHub Pages la app vive en /<repo>/; el workflow define BASE_PATH. En local es '/'.
  base: process.env.BASE_PATH || '/',
  // Firebase se carga bajo demanda (import dinámico) solo si está configurado
  build: { chunkSizeWarningLimit: 800, sourcemap: false },
})
