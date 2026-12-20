import { cpSync } from 'node:fs'
import { defineConfig } from 'vite'

// Only the Lab needs bundling. Both pages share the same media and documents.
export default defineConfig(({command,isPreview})=>({
  base: command === 'build' || isPreview ? '/Nasif/' : './',
  build: {
    target: 'es2022', assetsDir: 'bundles', chunkSizeWarningLimit: 650,
    rollupOptions: { input: 'lab.html' }
  },
  plugins: [{
    name: 'classic-portfolio',
    writeBundle({dir}) {
      for (const file of ['index.html','styles.css','depth.css','script.js','sculpture.js',
                          'scenes.js','shift.css','shift.js','assets']) {
        cpSync(file, dir + '/' + file, { recursive: true })
      }
    }
  }]
}))
