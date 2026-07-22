const fs = require('fs');
const path = require('path');
const http = require('http');

const ROOT = path.resolve(__dirname, '..');
const DOCS = path.join(ROOT, 'docs');

const PAGES = [
  { file: 'index.html', label: 'Home', snippet: 'Order something' },
  { file: 'menu/index.html', label: 'Menu', snippet: 'Full Menu' },
  { file: 'checkout/index.html', label: 'Checkout', snippet: 'Checkout' },
  { file: 'dish/index.html', label: 'Dish', snippet: 'dish-content' },
  { file: 'login/index.html', label: 'Login', snippet: 'Welcome back' },
  { file: 'signup/index.html', label: 'Signup', snippet: 'Create your account' },
  { file: 'orders/index.html', label: 'Orders', snippet: 'My Orders' },
  { file: 'profile/index.html', label: 'Profile', snippet: 'My Profile' },
  { file: 'favorites/index.html', label: 'Favorites', snippet: 'Favourites' },
  { file: 'help/index.html', label: 'Help', snippet: 'Help & Support' },
  { file: 'order-success/index.html', label: 'Order Success', snippet: 'Order Confirmed' },
];

const HTTP_ROUTES = [
  { url: '/', snippet: 'Order something' },
  { url: '/menu/', snippet: 'Full Menu' },
  { url: '/checkout/', snippet: 'Checkout' },
  { url: '/dish/?id=jollof-chicken', snippet: 'dish-content' },
  { url: '/login/', snippet: 'Welcome back' },
  { url: '/js/data.js', snippet: 'DISHES' },
  { url: '/css/style.css', snippet: 'Inter' },
  { url: '/images/default-avatar.svg', snippet: 'svg' },
];

function walkHtmlFiles(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtmlFiles(full, files);
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

function checkBuiltFiles() {
  const errors = [];
  const required = [
    'index.html',
    'js/data.js',
    'js/components.js',
    'js/cart.js',
    'js/routes.js',
    'css/style.css',
    'images/default-avatar.svg',
  ];

  for (const file of required) {
    if (!fs.existsSync(path.join(DOCS, file))) {
      errors.push(`Missing built file: docs/${file}`);
    }
  }

  return errors;
}

function checkPageContent() {
  const errors = [];

  for (const page of PAGES) {
    const full = path.join(DOCS, page.file);
    if (!fs.existsSync(full)) {
      errors.push(`Missing page: docs/${page.file}`);
      continue;
    }
    const content = fs.readFileSync(full, 'utf8');
    if (!content.includes(page.snippet)) {
      errors.push(`${page.label} (docs/${page.file}) missing: "${page.snippet}"`);
    }
  }

  return errors;
}

function checkLinksAndPaths() {
  const errors = [];
  const htmlFiles = walkHtmlFiles(DOCS);

  for (const file of htmlFiles) {
    const rel = path.relative(ROOT, file);
    const content = fs.readFileSync(file, 'utf8');

    if (/href=["'][^"']*\.html/.test(content)) {
      errors.push(`${rel} contains .html link`);
    }
    if (/src=["'][^"']*\.html/.test(content)) {
      errors.push(`${rel} contains .html script/src`);
    }
    if (/assets\/images/.test(content)) {
      errors.push(`${rel} still references assets/images`);
    }
  }

  const dataJs = fs.readFileSync(path.join(DOCS, 'js', 'data.js'), 'utf8');
  if (dataJs.includes('assets/images')) {
    errors.push('js/data.js still uses assets/images');
  }

  return errors;
}

function fetch(url, port) {
  return new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:${port}${url}`, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => resolve({ status: res.statusCode, body }));
    }).on('error', reject);
  });
}

async function checkHttpRoutes(port = 4173) {
  const errors = [];

  for (const route of HTTP_ROUTES) {
    try {
      const { status, body } = await fetch(route.url, port);
      if (status !== 200) {
        errors.push(`${route.url} returned HTTP ${status}`);
        continue;
      }
      if (!body.includes(route.snippet)) {
        errors.push(`${route.url} missing expected content: "${route.snippet}"`);
      }
    } catch (err) {
      errors.push(`${route.url} request failed: ${err.message}`);
    }
  }

  return errors;
}

async function main() {
  console.log('Verifying built site in docs/\n');

  const checks = [
    ['Built files', checkBuiltFiles()],
    ['Page content', checkPageContent()],
    ['Links and paths', checkLinksAndPaths()],
  ];

  let failed = false;
  for (const [name, errors] of checks) {
    if (errors.length) {
      failed = true;
      console.error(`${name} failed:`);
      errors.forEach((e) => console.error(`  ✗ ${e}`));
    } else {
      console.log(`✓ ${name}`);
    }
  }

  const serve = require('serve-handler');
  const server = http.createServer((req, res) =>
    serve(req, res, { public: DOCS })
  );

  await new Promise((resolve) => server.listen(4173, resolve));

  try {
    const httpErrors = await checkHttpRoutes(4173);
    if (httpErrors.length) {
      failed = true;
      console.error('\nHTTP route checks failed:');
      httpErrors.forEach((e) => console.error(`  ✗ ${e}`));
    } else {
      console.log('✓ HTTP routes');
    }
  } finally {
    server.close();
  }

  if (failed) process.exit(1);
  console.log('\nAll checks passed.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
