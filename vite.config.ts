import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    global: 'globalThis',
    'process.env': '{}',
  },
  resolve: {
    alias: {
      // 绝对路径指向 npm 包目录，防止 Vite 将 buffer 识别为 Node built-in 生成 browser-external stub
      buffer: path.resolve('node_modules/buffer'),
    },
  },
  optimizeDeps: {
    include: ['buffer'],
  },
})
