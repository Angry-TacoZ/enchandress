export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function normalizePath(path: string): string {
  const stripped = path.replace(/\/+$/, '');
  return stripped || '/';
}
