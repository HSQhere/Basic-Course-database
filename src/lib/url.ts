/**
 * GitHub Pages 项目站点的路径前缀。
 * Astro 的 base 会作用于静态资源，但手写的 href 不会自动加前缀，
 * 所以页面里的站内链接统一走 withBase()。
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
