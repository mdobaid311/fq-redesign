import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
    // Ensure a single gsap instance so core & plugins never mismatch.
    dedupe: ['gsap'],
  },
  optimizeDeps: {
    // Pre-bundle EVERY heavy dep up front. If Vite discovers a dep on-demand
    // when a lazy chunk loads, it re-optimizes and bumps the dep browserHash,
    // which then mixes old/new gsap chunks on the next reload -> the dev-only
    // "reading 'bind'" ScrollTrigger error. A complete include list prevents
    // any on-demand re-optimization. Delete node_modules/.vite after upgrades.
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'react-router-dom',
      'motion/react',
      'lucide-react',
      'lenis',
      'gsap',
      'gsap/ScrollTrigger',
      'gsap/SplitText',
    ],
  },
  server: {
    port: Number(process.env.PORT) || 5173,
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['motion/react'],
          gsap: ['gsap', 'lenis'],
        },
      },
    },
  },
})
