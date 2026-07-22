function getPathPrefix() {
  const script = document.querySelector('script[src*="routes.js"]');
  if (!script) return '';
  const src = script.getAttribute('src') || '';
  const match = src.match(/^(\.\.\/)+/);
  return match ? match[0] : '';
}

function route(page) {
  const prefix = getPathPrefix();
  if (!page || page === 'home') return prefix || './';
  return `${prefix}${page}/`;
}

function asset(path) {
  if (!path || path.startsWith('http') || path.startsWith('data:')) return path;
  return `${getPathPrefix()}${path}`;
}
