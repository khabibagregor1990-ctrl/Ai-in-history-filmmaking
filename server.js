import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.disable('x-powered-by');
const publicFiles = new Set([
  '/index.html',
  '/styles.css',
  '/app.js',
  '/manus-routes.json',
]);

app.use('/assets', express.static(path.join(__dirname, 'assets'), { dotfiles: 'ignore' }));
app.use('/images', express.static(path.join(__dirname, 'images'), { dotfiles: 'ignore' }));
app.use('/videos', express.static(path.join(__dirname, 'videos'), { dotfiles: 'ignore' }));

app.use((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(404).end();
  }
  if (publicFiles.has(req.path)) {
    return res.sendFile(path.join(__dirname, req.path.slice(1)));
  }
  return res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`QAZTARIH server listening on http://${HOST}:${PORT}`);
});
