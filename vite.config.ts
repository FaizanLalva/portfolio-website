import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

const figmaAssetPlugin = {
  name: 'figma-asset-resolver',
  resolveId(id: string) {
    if (id.startsWith('figma:asset/')) return '\0' + id
  },
  load(id: string) {
    if (id.startsWith('\0figma:asset/')) {
      const filename = id.slice('\0figma:asset/'.length)
      const assetPath = path.resolve(__dirname, 'src/assets', filename).replace(/\\/g, '/')
      return `export { default } from ${JSON.stringify(assetPath + '?url')}`
    }
  },
}

export default defineConfig({
  plugins: [
    figmaAssetPlugin,
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
