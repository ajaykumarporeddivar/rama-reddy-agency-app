import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['src/test/setup.ts'],
    coverage: {
      reporter: ['lcov', 'text'],
      inclusionThreshold: {
        branches: 70,
        functions: 80,
        lines: 80,
      },
    },
  },
});