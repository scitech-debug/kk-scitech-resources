import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main:      resolve(__dirname, 'index.html'),
        teachers:  resolve(__dirname, 'teachers.html'),
        courses:   resolve(__dirname, 'courses.html'),
        resources: resolve(__dirname, 'resources.html'),
      },
    },
  },
})
