import { defineConfig } from 'vite';

// The second half of `npm run build`: bundles the link preview function, with the index.html built before it,
// and the build image function.
export default defineConfig({
  build: {
    ssr: true,
    outDir: 'dist-server',
    copyPublicDir: false,
    rollupOptions: { input: { preview: 'src/server/preview.ts', buildImage: 'src/server/buildImage.ts' } },
  },
});
