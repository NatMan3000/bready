import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { readFileSync } from 'node:fs'
import type { Plugin } from 'vite'

// iOS home-screen icon (2 Nov 2026, same fix as Fruity): iOS 26's Add to Home Screen sheet loads the
// touch icon through its own loader, which can fail on a network URL and then shows a letter tile.
// Embedding the 180px opaque PNG as a data: URI in the page head takes the network out of it, and
// SVG touch icons are not used for the Home Screen at all.
function inlineTouchIcon(): Plugin {
  return {
    name: 'bready-inline-touch-icon',
    transformIndexHtml(html) {
      const png = readFileSync(new URL('./public/apple-touch-icon.png', import.meta.url)).toString('base64')
      return html.replace('<!--TOUCH-ICON-->', `<link rel="apple-touch-icon" sizes="180x180" href="data:image/png;base64,${png}" />`)
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/bready/',  // GitHub Pages base path
  plugins: [
    react(),
    tailwindcss(),
    inlineTouchIcon(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.svg',
        'apple-touch-icon.svg',
        'apple-touch-icon.png',
        'pwa-192x192.svg',
        'pwa-512x512.svg'
      ],
      manifest: {
        name: 'Bready - Bread Encyclopedia',
        short_name: 'Bready',
        description: 'Discover bread varieties and learn how to make them at home',
        theme_color: '#f59e0b',
        background_color: '#fef3c7',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/bready/',
        start_url: '/bready/',
        categories: ['food', 'lifestyle', 'education'],
        // PNG first and cache-busted (iOS home-screen icon fix, 2 Nov 2026); SVG kept for other browsers
        icons: [
          { src: 'pwa-192x192.png?v=2', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'pwa-512x512.png?v=2', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'pwa-512x512.png?v=2', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          { src: 'pwa-512x512.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'any' }
        ]
      },
      workbox: {
        // Cache all static assets
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,jpeg,gif,webp,woff,woff2,ttf,eot,ico,json}'],
        // Runtime caching for any additional assets
        runtimeCaching: [
          {
            // Cache Google Fonts
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365 // 1 year
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            // Cache font files
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'gstatic-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365 // 1 year
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          }
        ]
      },
      devOptions: {
        enabled: true // Enable PWA in dev mode for testing
      }
    })
  ],
})
