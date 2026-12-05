import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('three') || id.includes('@react-three')) return 'vendor-three'
            if (id.includes('matter-js') || id.includes('canvas-confetti')) return 'vendor-physics'
            if (id.includes('gsap') || id.includes('lenis')) return 'vendor-scroll'
            if (id.includes('framer-motion')) return 'vendor-motion'
            if (id.includes('react-router') || id.includes('react-dom') || id.includes('react/')) {
              return 'vendor-react'
            }
          }
          return undefined
        },
      },
    },
  },
})
