import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // If deploying to GitHub Pages at https://USERNAME.github.io/Southern-Miss-RoboSub/
  // uncomment the next line and set the correct base:
  // base: '/Southern-Miss-RoboSub/'
})
