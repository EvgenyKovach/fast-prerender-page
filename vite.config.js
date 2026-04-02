import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
const require = createRequire(import.meta.url)
const vitePrerender = require('vite-plugin-prerender')
const Renderer = vitePrerender.PuppeteerRenderer

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(__dirname, '../public/lending-vite')
const prerenderPlugin = vitePrerender({
  staticDir: outDir,
  outputDir: outDir,
  indexPath: path.join(outDir, 'index.html'),
  routes: ['/'],
  renderer: new Renderer({
    renderAfterTime: 1200,
  }),
  minify: {
    collapseWhitespace: true,
    removeComments: true,
  },
  postProcess(context) {
    context.html = context.html
      .replace(/(src|href)="\/assets\//g, '$1="/lending-vite/assets/')
      .replace(/(src|href)="\/favicon\.svg/g, '$1="/lending-vite/favicon.svg')
      .replace(/(src|href)="\/icons\.svg/g, '$1="/lending-vite/icons.svg')

    return context
  },
})

let prerenderExecuted = false
const originalCloseBundle = prerenderPlugin.closeBundle
prerenderPlugin.closeBundle = async function closeBundleOnce(...args) {
  if (prerenderExecuted) {
    return
  }

  prerenderExecuted = true
  return originalCloseBundle?.apply(this, args)
}

export default defineConfig({
  base: '/',
  plugins: [
    vue(),
    prerenderPlugin,
  ],
  build: {
    outDir,
    emptyOutDir: true,
    target: 'chrome64',
  },
})
