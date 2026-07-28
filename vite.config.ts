import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon-192.png', 'icons/icon-512.png'],
      manifest: {
        name: '阿紫家庭空间',
        short_name: '家庭空间',
        description: '角色化家庭数字生活入口',
        theme_color: '#5BA88A',
        background_color: '#F2F7F4',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/azil-family-space/',
        scope: '/azil-family-space/',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        runtimeCaching: [
          { urlPattern: ({ url }) => url.origin === self.location.origin, handler: 'NetworkFirst', options: { cacheName: 'app-cache' } }
        ]
      }
    })
  ],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  base: '/azil-family-space/',
  server: { host: true, port: 5173 }
})
