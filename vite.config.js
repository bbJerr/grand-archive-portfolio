import process from 'node:process'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Link previews need full addresses. Netlify announces the site's address as
 * `URL` during a build, so nothing has to be typed in here.
 */
function siteAddress() {
  const address = process.env.URL ?? ''
  return {
    name: 'site-address',
    transformIndexHtml: (html) => html.replaceAll('%SITE_ADDRESS%', address),
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss(), siteAddress()],
})
