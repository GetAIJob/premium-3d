import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: {
    // Screenshots stay real files: cacheable, and never inlined into the JavaScript.
    assetsInlineLimit: 0,
    // three.js is one lazy chunk, loaded after the first paint.
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      output: isSsrBuild
        ? {}
        : {
            codeSplitting: {
              groups: [
                // Vite's preload helper must not ride along in the 3D chunk.
                { name: 'preload-helper', test: /preload-helper/, priority: 40 },
                { name: 'vendor-react', test: /node_modules[\\/](react|react-dom|scheduler|use-sync-external-store)[\\/]/, priority: 30 },
                { name: 'vendor-gsap', test: /node_modules[\\/]gsap[\\/]/, priority: 20 },
                { name: 'vendor-3d', test: /node_modules[\\/](three|@react-three)[\\/]/, priority: 10 },
              ],
            },
          },
    },
  },
}))
