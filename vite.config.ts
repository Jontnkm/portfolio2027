import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this repo at https://<user>.github.io/portfolio2027/
// If you later move to a custom domain or a <user>.github.io repo, change base to '/'.
export default defineConfig({
  base: '/portfolio2027/',
  plugins: [react()],
})
