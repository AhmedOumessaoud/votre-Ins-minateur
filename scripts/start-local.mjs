import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const url = 'http://127.0.0.1:5173/';
const vite = path.join(root, 'node_modules/vite/bin/vite.js');
if (!existsSync(vite)) {
  console.error('Dependencies manquantes. Executez npm install dans ce dossier, puis relancez OUVRIR-LE-SITE.cmd.');
  process.exit(1);
}
async function ready() {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(700) });
    return response.ok && (await response.text()).includes('/src/main.tsx');
  } catch { return false; }
}
if (!(await ready())) {
  const server = spawn(process.execPath, [vite, '--host', '127.0.0.1', '--port', '5173', '--strictPort'], {
    cwd: root, detached: true, windowsHide: true, stdio: 'ignore',
  });
  server.unref();
  let started = false;
  for (let i = 0; i < 30; i++) {
    if (await ready()) { started = true; break; }
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  if (!started) {
    console.error('Impossible de demarrer le serveur. Executez npm run dev pour afficher le diagnostic.');
    process.exit(1);
  }
}
console.log('Site disponible : ' + url);
if (!process.argv.includes('--no-open')) {
  const browser = spawn('cmd.exe', ['/c', 'start', '', url], { windowsHide: true, stdio: 'ignore' });
  browser.unref();
}
