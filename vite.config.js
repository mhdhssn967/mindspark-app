import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['**/*'],
      manifest: {
        name: 'Mindspark App',
        short_name: 'Mindspark',
        description: 'Educational Games',
        theme_color: '#EAF6FF',
        background_color: '#FFF9EE',
        display: 'fullscreen',
        icons: [
          {
            src: 'logo.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'logo.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,mp3,jpg,jpeg}'],
        maximumFileSizeToCacheInBytes: 20 * 1024 * 1024, // 20MB limit
      }
    })
  ],
})
