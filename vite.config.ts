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
    // Pre-bundle EVERY heavy dep up front (including the lazy-loaded three /
    // fiber used by the WebGL hero). If we let Vite discover three on-demand
    // when the lazy chunk loads, it re-optimizes and bumps the dep browserHash,
    // which then mixes old/new gsap chunks on the next reload -> the dev-only
    // "reading 'bind'" ScrollTrigger error. A complete include list prevents
    // any on-demand re-optimization. Delete node_modules/.vite after upgrades.
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'react-router-dom',
      'framer-motion',
      'lucide-react',
      'lenis',
      'gsap',
      'gsap/ScrollTrigger',
      'gsap/SplitText',
      'three',
      '@react-three/fiber',
    ],
  },
  server: {
    port: Number(process.env.PORT) || 5173,
    host: true,
  },
  build: {
    // The Three.js hero is lazy-loaded on the home page only, so a larger
    // isolated chunk is expected and acceptable.
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          gsap: ['gsap', 'lenis'],
        },
      },
    },
  },
})
