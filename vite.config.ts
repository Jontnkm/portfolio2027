import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { stats } from './src/data/projects'

/** Replaces {{stats.xxx}} in index.html with the numbers from src/data/projects.ts. */
function statsInHtml(): Plugin {
  return {
    name: 'stats-in-html',
    transformIndexHtml: html => html.replace(/\{\{\s*stats\.(\w+)\s*\}\}/g, (all, key: string) =>
      key in stats ? String(stats[key as keyof typeof stats]) : all),
  }
}

// GitHub Pages serves this repo at https://<user>.github.io/portfolio2027/
// If you later move to a custom domain or a <user>.github.io repo, change base to '/'.
export default defineConfig({
  base: '/portfolio2027/',
  plugins: [react(), statsInHtml()],
})
