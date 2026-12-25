import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

/** Answers build images in development with the code that Vercel runs in production. */
const buildImages: Plugin = {
  name: 'build-images',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (!req.url?.startsWith('/img/builds/')) return next();
      try {
        const { default: fn } = await server.ssrLoadModule('/src/server/buildImage.ts');
        const answer: Response = await fn.fetch(new Request(new URL(req.url, 'http://localhost')));
        res.statusCode = answer.status;
        res.setHeader('Content-Type', answer.headers.get('Content-Type') ?? 'text/plain');
        res.end(Buffer.from(await answer.arrayBuffer()));
      } catch (e) {
        next(e);
      }
    });
  },
};

// Vite compiles the JSX itself, from the "jsx" options in tsconfig.json, so there is no Preact plugin.
export default defineConfig({
  plugins: [buildImages],
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'node',
          include: ['src/lib/**/*.test.ts', 'src/server/**/*.test.ts', 'scripts/**/*.test.ts'],
          exclude: ['**/*.dom.test.ts'],
          // Vitest empties CSS files; the build image reads its colours from this one.
          css: { include: /tokens\.css/ },
        },
      },
      {
        extends: true,
        test: {
          name: 'dom',
          environment: 'jsdom',
          include: ['src/**/*.dom.test.{ts,tsx}'],
          setupFiles: ['src/test/setup-dom.ts'],
        },
      },
    ],
    coverage: {
      provider: 'v8',
      include: ['src/lib/**/*.ts', 'src/server/render/**/*.ts'],
      exclude: ['**/*.test.ts', 'src/lib/data/types.ts'],
      reporter: ['text-summary', 'text', 'cobertura', 'html'],
      thresholds: { lines: 90, statements: 90, functions: 90, branches: 85 },
    },
  },
});
