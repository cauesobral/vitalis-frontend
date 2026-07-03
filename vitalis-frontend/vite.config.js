import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// CORS no backend (CorsConfig.java) libera apenas http://localhost:5173,
// então mantemos a porta padrão do Vite para bater com o que o Spring espera.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
