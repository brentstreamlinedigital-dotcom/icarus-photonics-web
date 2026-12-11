import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const isWwwrootTarget = process.env.TARGET === 'wwwroot';
  const outDir = isWwwrootTarget
    ? '/Users/brent/IcarusPhotonics/wwwroot'
    : 'dist';

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    },
    build: {
      outDir,
      emptyOutDir: !isWwwrootTarget, // Don't purge wwwroot media folder if targeting Umbraco
      sourcemap: mode === 'development',
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom']
          }
        }
      }
    },
    server: {
      port: 5173,
      proxy: {
        '/umbraco/delivery/api': {
          target: process.env.VITE_UMBRACO_API_URL || 'http://localhost:19116',
          changeOrigin: true
        }
      }
    }
  };
});
