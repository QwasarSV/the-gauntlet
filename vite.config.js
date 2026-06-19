import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' makes the built site use RELATIVE asset paths.
// That is what lets ANY fork deploy to GitHub Pages without editing this file,
// no matter what the repo is named (e.g. https://<user>.github.io/<any-repo>/).
// Do not change this to an absolute '/something/' path unless you know why.
export default defineConfig({
  base: './',
  plugins: [react()],
})
