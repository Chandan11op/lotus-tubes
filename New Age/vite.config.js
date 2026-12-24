import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CLIENT_PUBLIC_DIR = path.resolve(__dirname, '../client/public');
const CLIENT_CATALOGUE_DIR = path.resolve(__dirname, '../client/catalogue');
const NEW_AGE_PUBLIC_DIR = path.resolve(__dirname, 'public');

const MIME_TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.json': 'application/json',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
};

function createSharedAssetMiddleware() {
  return (req, res, next) => {
    if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) return next();
    const rawPath = decodeURIComponent(req.url.split('?')[0]);
    if (
      !rawPath.startsWith('/F.Assets/') &&
      !rawPath.startsWith('/assets/') &&
      !rawPath.startsWith('/catalogue/')
    ) {
      return next();
    }

    const rel = rawPath.replace(/^\/+/, '');
    const candidates = [
      path.join(NEW_AGE_PUBLIC_DIR, rel),
      path.join(CLIENT_PUBLIC_DIR, rel),
      rawPath.startsWith('/catalogue/')
        ? path.join(CLIENT_CATALOGUE_DIR, rel.replace(/^catalogue[\\/]/, ''))
        : null,
    ].filter(Boolean);

    const hit = candidates.find((p) => {
      const resolved = path.resolve(p);
      return (
        (resolved.startsWith(NEW_AGE_PUBLIC_DIR) ||
          resolved.startsWith(CLIENT_PUBLIC_DIR) ||
          resolved.startsWith(CLIENT_CATALOGUE_DIR)) &&
        fs.existsSync(resolved) &&
        fs.statSync(resolved).isFile()
      );
    });

    if (!hit) return next();

    const ext = path.extname(hit).toLowerCase();
    const stat = fs.statSync(hit);
    res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');

    // Support HTTP Range requests for seamless video scrubbing
    const range = req.headers.range;
    if (range) {
      const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
      const start = parseInt(startStr, 10) || 0;
      const end = endStr ? Math.min(stat.size - 1, parseInt(endStr, 10)) : stat.size - 1;
      res.statusCode = 206;
      res.setHeader('Content-Range', `bytes ${start}-${end}/${stat.size}`);
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Content-Length', end - start + 1);
      if (req.method === 'HEAD') return res.end();
      return fs.createReadStream(hit, { start, end }).pipe(res);
    }

    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Length', stat.size);
    if (req.method === 'HEAD') return res.end();
    return fs.createReadStream(hit).pipe(res);
  };
}

function serveSharedLotusAssets() {
  return {
    name: 'serve-shared-lotus-assets',
    configureServer(server) {
      server.middlewares.use(createSharedAssetMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(createSharedAssetMiddleware());
    },
  };
}

export default defineConfig({
  plugins: [react(), serveSharedLotusAssets()],
  optimizeDeps: {
    esbuildOptions: {
      target: 'es2022',
    },
  },
  esbuild: {
    target: 'es2022',
  },
  server: {
    port: 5175,
    host: true,
  },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
});
