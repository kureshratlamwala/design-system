/**
 * Docs site build. `npm run dev` serves it with hot reload; `npm run build` writes dist/site for Vercel.
 * The MUI X licence key comes from LUMBER_MUI_X_LICENSE (Vercel environment) or .env.local at the repo root.
 */
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

const root = path.resolve(__dirname, '../..');
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, root, 'LUMBER_'), ...process.env };
  const license = env.LUMBER_MUI_X_LICENSE || '';
  const logoFile = path.join(root, 'scripts/logo.txt');
  const logo = fs.existsSync(logoFile) ? fs.readFileSync(logoFile, 'utf8').trim() : '';
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'packages/ui/package.json'), 'utf8'));
  console.log(license ? 'MUI X licence: set' : 'MUI X licence: not set (watermark shows)');
  return {
    root: __dirname,
    plugins: [react()],
    define: { __LOGO__: JSON.stringify(logo), __MUI_X_LICENSE__: JSON.stringify(license), __LDS_VERSION__: JSON.stringify(pkg.version) },
    server: { port: 5173, fs: { allow: [root] } },
    preview: { port: 4173 },
    build: {
      outDir: path.join(root, 'dist/site'), emptyOutDir: true, target: 'es2020', chunkSizeWarningLimit: 4000,
      rollupOptions: { output: { manualChunks: { mui: ['@mui/material', '@emotion/react', '@emotion/styled'], 'mui-x': ['@mui/x-data-grid-premium', '@mui/x-date-pickers-pro', '@mui/x-charts-premium', '@mui/x-tree-view-pro'] } } },
    },
  };
});
