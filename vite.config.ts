import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // Set DISABLE_HMR=true untuk mematikan hot reload.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Matikan pemantauan file saat DISABLE_HMR=true.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
