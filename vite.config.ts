import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-react')) return 'icons';
            if (id.includes('react-router')) return 'router';
            return 'vendor';
          }
          if (
            id.includes('src/data/blogs.ts') ||
            id.includes('src/data/blogExpansionsPart1.ts') ||
            id.includes('src/data/blogExpansionsPart2.ts') ||
            id.includes('src/data/blogKeywordDeepDive.ts')
          ) {
            return 'blog-data';
          }
        },
      },
    },
  },
  ssr: {
    noExternal: ['react-router-dom', 'react-router', 'lucide-react'],
  },
});
