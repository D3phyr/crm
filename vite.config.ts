import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import vuetify from 'vite-plugin-vuetify'
// https://vite.dev/config/
export default defineConfig({
  clearScreen: true,
  server: {
    port: 3033, // Change to your desired port
  },
  plugins: [
    vue(),
    vueDevTools(),
    vuetify({
      autoImport: true, // Enables automatic component imports
      // Add other options as needed, e.g., styles: 'sass',
    }),
  ],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/assets/styles/_variables.scss" as *;`,
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
    extensions: ['.js', '.vue', '.ts', '.tsx', '.jsx'],
  },
})
