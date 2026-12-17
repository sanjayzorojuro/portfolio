import type { Project } from './types.ts';

const root = document.getElementById('root');
if (!root?.dataset.root) throw new Error('The page is missing its site root.');

export const siteRoot = new URL(root.dataset.root, window.location.href);
export const page = root.dataset.page ?? 'home';

export function siteUrl(path = '') {
  return new URL(path, siteRoot).href;
}

export function projectUrl(project: Project) {
  return siteUrl(`projects/${project.route}/`);
}
