import { defineConfig } from 'vite';

export default defineConfig({
  // Using relative paths makes the compiled site portable across GitHub Pages subfolders
  base: './',
  build: {
    outDir: 'dist',
  }
});
