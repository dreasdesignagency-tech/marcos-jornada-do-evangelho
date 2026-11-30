import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// ENABLE_DEV_TOOLS: ferramentas de desenvolvimento (modo DEV, painel, atalhos Alt+…).
//   npm run dev        → ligado   (servidor local)
//   npm run build:dev  → ligado   (versão interna de testes, em dist/)
//   npm run build      → DESLIGADO (versão final: o código DEV nem entra no pacote)
export default defineConfig(({ mode }) => {
  const devTools = mode === 'development' || mode === 'devtools' || process.env.ENABLE_DEV_TOOLS === '1';
  return {
    base: './',
    plugins: [react(), tailwindcss()],
    server: { port: 5173, host: true },
    define: { __ENABLE_DEV_TOOLS__: JSON.stringify(devTools) },
    build: {
      chunkSizeWarningLimit: 2000,
      rollupOptions: { input: { main: 'index.html', cenario: 'cenario.html' } },
    },
  };
});
