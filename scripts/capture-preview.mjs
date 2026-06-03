#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const siteDir = resolve('site');
const outputPath = resolve(process.argv[2] || 'site/assets/previews/homepage.png');
const port = Number(process.env.PORT || 4173);

const browserCandidates = [
  process.env.CHROME_BIN,
  'chromium',
  'chromium-browser',
  'google-chrome',
  'google-chrome-stable',
  'chrome',
].filter(Boolean);

const mimeTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
]);

function checkBrowser(command) {
  return new Promise((resolveCheck) => {
    const child = spawn(command, ['--version'], { stdio: 'ignore' });
    child.on('error', () => resolveCheck(false));
    child.on('exit', (code) => resolveCheck(code === 0));
  });
}

async function findBrowser() {
  for (const candidate of browserCandidates) {
    if (await checkBrowser(candidate)) return candidate;
  }

  return null;
}

function createStaticServer() {
  return createServer(async (request, response) => {
    try {
      const url = new URL(request.url, `http://127.0.0.1:${port}`);
      const pathname = url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname);
      const filePath = join(siteDir, pathname);
      const data = await readFile(filePath);
      response.writeHead(200, { 'content-type': mimeTypes.get(extname(filePath)) || 'application/octet-stream' });
      response.end(data);
    } catch {
      response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      response.end('Not found');
    }
  });
}

function waitForExit(child) {
  return new Promise((resolveExit, rejectExit) => {
    child.on('error', rejectExit);
    child.on('exit', (code) => {
      if (code === 0) resolveExit();
      else rejectExit(new Error(`Browser exited with code ${code}`));
    });
  });
}

const browser = await findBrowser();
if (!browser) {
  console.error('No Chromium/Chrome binary found. Set CHROME_BIN=/path/to/chrome or install Chromium/Chrome.');
  process.exit(1);
}

mkdirSync(resolve(outputPath, '..'), { recursive: true });

const server = createStaticServer();
await new Promise((resolveListen) => server.listen(port, '127.0.0.1', resolveListen));

try {
  const url = `http://127.0.0.1:${port}/`;
  const child = spawn(browser, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    '--window-size=1440,1600',
    `--screenshot=${outputPath}`,
    url,
  ], { stdio: 'inherit' });

  await waitForExit(child);
  if (!existsSync(outputPath)) throw new Error(`Screenshot was not created at ${outputPath}`);
  console.log(`Screenshot saved to ${outputPath}`);
} finally {
  server.close();
}
