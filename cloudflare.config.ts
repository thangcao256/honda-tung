import { bindings, defineConfig } from '@cloudflare/config';

export default defineConfig({
  worker: {
    name: 'honda-tung',
    compatibilityDate: '2026-12-31',
    entrypoint: './worker/index.ts',
    workersDev: true,
    domains: ['hondatung.store', 'www.hondatung.store'],
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      notFoundHandling: 'single-page-application',
      runWorkerFirst: ['/api/*'],
    },
    env: {
      DB: bindings.d1({
        id: '801472ab-5690-42a3-a4e2-486fcaa34cdc',
        name: 'honda-tung-db',
      }),
      ADMIN_PASSWORD: bindings.secret(),
      ADMIN_SESSION_SECRET: bindings.secret(),
    },
  },
});
