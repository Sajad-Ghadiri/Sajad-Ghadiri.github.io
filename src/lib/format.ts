const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2023-09" → "Sep 2023" */
export function formatMonth(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return m ? `${MONTHS[m - 1]} ${y}` : String(y); // "2023" stays "2023"
}

/** Timeline label; a missing end means "Present". */
export function formatRange(start: string, end?: string): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`;
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function isExternal(url: string): boolean {
  return /^https?:\/\//.test(url) || url.startsWith('mailto:');
}

/** Prefix a site-relative path with the configured base (keeps links working if the site moves to a sub-path). */
export function url(path: string): string {
  if (isExternal(path) || path.startsWith('#')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
