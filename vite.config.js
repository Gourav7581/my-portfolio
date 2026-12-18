import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  // Browser profiles and screenshots are not application entry points.
  optimizeDeps: { entries: ['index.html'] },
  server: { watch: { ignored: ['**/artifacts/**', '**/.npm-cache/**'] } },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-core': ['three'],
          'react-core': ['react', 'react-dom'],
        },
      },
    },
  },
});
