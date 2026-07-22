const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const ROUTES = [
  'menu',
  'checkout',
  'dish',
  'login',
  'signup',
  'orders',
  'profile',
  'favorites',
  'help',
  'order-success',
];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyFile(from, to) {
  ensureDir(path.dirname(to));
  fs.copyFileSync(from, to);
  console.log(`  ${path.relative(ROOT, from)} → ${path.relative(ROOT, to)}`);
}

function copyDir(from, to) {
  if (!fs.existsSync(from)) return;
  ensureDir(to);
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dest);
    else fs.copyFileSync(src, dest);
  }
}

function fixImagePaths(content) {
  return content.replace(/assets\/images\//g, 'images/');
}

console.log('Migrating to Next-like app/ structure...\n');

if (fs.existsSync(path.join(ROOT, 'index.html'))) {
  let home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  home = fixImagePaths(home);
  copyFile(path.join(ROOT, 'index.html'), path.join(ROOT, 'app', 'page.html'));
  fs.writeFileSync(path.join(ROOT, 'app', 'page.html'), home);
}

for (const route of ROUTES) {
  const from = path.join(ROOT, route, 'index.html');
  if (!fs.existsSync(from)) continue;
  let html = fs.readFileSync(from, 'utf8');
  html = fixImagePaths(html);
  const to = path.join(ROOT, 'app', route, 'page.html');
  ensureDir(path.dirname(to));
  fs.writeFileSync(to, html);
  console.log(`  ${route}/index.html → app/${route}/page.html`);
}

if (fs.existsSync(path.join(ROOT, 'css', 'style.css'))) {
  copyFile(path.join(ROOT, 'css', 'style.css'), path.join(ROOT, 'public', 'css', 'style.css'));
}

const imageSources = [
  path.join(ROOT, 'assets', 'images'),
  path.join(ROOT, 'public', 'images'),
];
for (const src of imageSources) {
  copyDir(src, path.join(ROOT, 'public', 'images'));
}

console.log('\nMigration complete. Run: npm run build');
