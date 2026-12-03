// GitHub Pages has no SPA routing: serve index.html for unknown paths like /portfolio2027/work/adiga
import { copyFileSync } from 'node:fs'
copyFileSync('dist/index.html', 'dist/404.html')
console.log('spa-fallback: dist/404.html written')
