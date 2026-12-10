import { readFileSync } from 'node:fs';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { contextualLessonPaths, publicPaths } from './site.mjs';

function staticPages() {
  const library = JSON.parse(readFileSync('src/generated/library.json', 'utf8'));
  return [...publicPaths(library), ...contextualLessonPaths(library)].map((path: string) => ({
    path,
  }));
}

export default defineConfig(({ command }) => ({
  plugins: [
    tanstackStart({
      prerender: {
        enabled: command === 'build',
        autoStaticPathsDiscovery: false,
        crawlLinks: false,
        failOnError: true,
      },
      pages: command === 'build' ? staticPages() : [],
    }),
    react(),
  ],
}));
