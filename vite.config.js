import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        entryFileNames: 'assets/safd-app-[hash].js',
        chunkFileNames: 'assets/safd-chunk-[hash].js',
        assetFileNames: 'assets/safd-asset-[hash][extname]'
      }
    }
  }
})
