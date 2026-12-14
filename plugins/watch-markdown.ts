import type { AstroIntegration } from 'astro'

import { readdirSync } from 'node:fs'

/**
 * Reloads the Markdown configuration when its local plugins change. Astro loads
 * these outside the page module graph.
 *
 * @returns Integration that watches Markdown processing and source files.
 */
export function watchMarkdown(): AstroIntegration {
  return {
    hooks: {
      'astro:config:setup': ({ addWatchFile, command }) => {
        if (command !== 'dev') {
          return
        }
        let plugins = new URL('./', import.meta.url)
        for (let file of readdirSync(plugins)) {
          if (file !== 'report-demo.ts' && file.endsWith('.ts')) {
            addWatchFile(new URL(file, plugins))
          }
        }
        addWatchFile(new URL('../utils/get-changed-range.ts', import.meta.url))
      },
    },
    name: 'mootant:watch-markdown',
  }
}
