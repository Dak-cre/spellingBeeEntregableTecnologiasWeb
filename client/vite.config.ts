import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// En desarrollo, /api se redirige al servidor Node (puerto 4000).
// host: true → los jueces pueden entrar desde otras computadoras de la misma red.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@shared': path.resolve(__dirname, '../shared'), // tipos, reglas y validaciones compartidas con el servidor
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    host: true,
    proxy: { '/api': 'http://localhost:4000' },
  },
});
