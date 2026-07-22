const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'app');
const PUBLIC = path.join(ROOT, 'public');
const JS = path.join(ROOT, 'js');
const DOCS = path.join(ROOT, 'docs');

function rmrf(dir) {
  if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) {
    console.warn(`Skip missing folder: ${src}`);
    return;
  }
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

function buildPages() {
  const home = path.join(APP, 'page.html');
  if (!fs.existsSync(home)) {
    throw new Error('Missing app/page.html — run: node scripts/migrate-to-app.js');
  }

  fs.mkdirSync(DOCS, { recursive: true });
  fs.copyFileSync(home, path.join(DOCS, 'index.html'));

  for (const name of fs.readdirSync(APP)) {
    const dir = path.join(APP, name);
    if (!fs.statSync(dir).isDirectory()) continue;
    const page = path.join(dir, 'page.html');
    if (!fs.existsSync(page)) continue;
    const outDir = path.join(DOCS, name);
    fs.mkdirSync(outDir, { recursive: true });
    fs.copyFileSync(page, path.join(outDir, 'index.html'));
    console.log(`  app/${name}/page.html → docs/${name}/index.html`);
  }

  console.log('  app/page.html → docs/index.html');
}

function build() {
  console.log('Building GitHub Pages output → docs/\n');
  rmrf(DOCS);
  buildPages();
  copyDir(PUBLIC, DOCS);
  copyDir(JS, path.join(DOCS, 'js'));

  const nojekyll = path.join(ROOT, '.nojekyll');
  if (fs.existsSync(nojekyll)) {
    fs.copyFileSync(nojekyll, path.join(DOCS, '.nojekyll'));
  }

  console.log('\nBuild complete.');
}

build();
