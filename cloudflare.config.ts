import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'doc2epub',
    compatibilityDate: '2026-12-03',
    workersDev: true,
    previewUrls: true,
  },
});
