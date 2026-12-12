import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
export default defineConfig({
  base: './', publicDir: false, plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  build: { outDir: '../site/app', emptyOutDir: true, assetsInlineLimit: 1e8, cssCodeSplit: false,
    rolldownOptions: { input: path.resolve(__dirname, 'hosted.html'), output: { format: 'iife', codeSplitting: false, entryFileNames: 'app.js', assetFileNames: 'app[extname]' } } },
})
