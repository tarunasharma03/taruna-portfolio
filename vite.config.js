import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Replace 'taruna-portfolio' with your GitHub repository name if different.
// If deploying to https://<username>.github.io/ (a user site), use base: '/'.
export default defineConfig({
  plugins: [react()],
  base: '/taruna-portfolio/',
})
