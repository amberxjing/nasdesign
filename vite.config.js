import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 使用相对路径 base，保证部署到 GitHub Pages 子路径时资源能正确加载
export default defineConfig({
  base: './',
  plugins: [react()],
});
