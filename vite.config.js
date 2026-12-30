import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const PHOTO_ID = 'virtual:photos';
const RESOLVED_ID = '\0virtual:photos';
const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.avif']);
const SKIP = ['hero']; // folders that are not categories

function listPhotos() {
  const root = path.resolve('public/images');
  const photos = {};
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory() || SKIP.includes(entry.name)) continue;
    const names = fs
      .readdirSync(path.join(root, entry.name))
      .filter((n) => !n.startsWith('.') && IMAGE_EXT.has(path.extname(n).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    if (names.length) {
      photos[entry.name] = names.map(
        (n) => `images/${encodeURIComponent(entry.name)}/${encodeURIComponent(n)}`
      );
    }
  }
  return photos;
}

function photoFolders() {
  return {
    name: 'photo-folders',
    resolveId(id) {
      if (id === PHOTO_ID) return RESOLVED_ID;
    },
    load(id) {
      if (id === RESOLVED_ID) return `export default ${JSON.stringify(listPhotos())}`;
    },
    configureServer(server) {
      const dir = path.resolve('public/images');
      server.watcher.add(dir);
      const reload = (file) => {
        if (!path.resolve(file).startsWith(dir)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      ['add', 'unlink', 'unlinkDir'].forEach((event) => server.watcher.on(event, reload));
    },
  };
}

export default defineConfig({ base: '/', plugins: [photoFolders(), react()] });