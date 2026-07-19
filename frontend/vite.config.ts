import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Replace Node's `path` with a browser-friendly implementation
      path: "path-browserify",
    },
  },
  optimizeDeps: {
    include: ["path-browserify"],
  },
})
