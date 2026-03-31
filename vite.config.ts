import { defineConfig } from 'vite'

export default defineConfig({
  root: 'src',           // index.html lives in src/
  build: {
    outDir: '../dist',   // output next to src/, not inside it
    emptyOutDir: true,
    sourcemap: true,     // source maps
    minify: 'terser',    // minify JS
  },
})