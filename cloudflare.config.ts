import { bindings, defineConfig } from '@cloudflare/config';

export default defineConfig({
  worker: {
    name: 'honda-tung',
    compatibilityDate: '2027-01-01',
    entrypoint: './worker/index.ts',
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
      DB: bindings.d1({ name: 'honda-tung-db' }),
      ADMIN_PASSWORD: bindings.secret(),
      ADMIN_SESSION_SECRET: bindings.secret(),
    },
  },
});
