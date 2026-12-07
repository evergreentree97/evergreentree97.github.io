import { defineConfig } from 'vite'
import preact from '@preact/preset-vite'

export default defineConfig({
  plugins: [preact()],
  base: '/',
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    rolldownOptions: {
      input: {
        main: 'index.html',
        dayone: 'dayone/index.html',
      },
    },
  },
})
