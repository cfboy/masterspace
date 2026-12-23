import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { type Connect, type Plugin, defineConfig } from 'vite';

/** Serves the Studio for every /admin/* route locally (netlify.toml does it in production). */
function adminRoutes(): Plugin {
  const rewrite: Connect.NextHandleFunction = (req, _res, next) => {
    if (/^\/admin(\/[^.]*)?(\?.*)?$/.test(req.url ?? '')) req.url = '/admin/index.html';
    next();
  };
  return {
    name: 'admin-routes',
    configureServer: (server) => void server.middlewares.use(rewrite),
    configurePreviewServer: (server) => void server.middlewares.use(rewrite),
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [react(), tailwindcss(), adminRoutes()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: isSsrBuild
    ? { copyPublicDir: false }
    : {
        rollupOptions: {
          // Separate entries keep the Studio out of the public site's bundle
          input: {
            main: path.resolve(__dirname, 'index.html'),
            admin: path.resolve(__dirname, 'admin/index.html'),
          },
        },
      },
}));
