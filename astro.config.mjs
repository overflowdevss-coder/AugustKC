// @ts-check
import { defineConfig } from 'astro/config'

// PLACEHOLDER domain (.example is reserved): set the real one before launch, together with BUSINESS.url.
export default defineConfig({
  site: 'https://augustkc.example',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  server: { port: 4390 },
})
