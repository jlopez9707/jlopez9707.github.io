import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/ui';

/** Proyectos publicados de un idioma, ordenados por `order`. */
export async function getProjects(lang: Lang) {
  const all = await getCollection('projects', (p) => p.data.lang === lang && !p.data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** "agente-whatsapp.es" -> "agente-whatsapp" */
export function projectSlug(id: string) {
  return id.replace(/\.(es|en)$/, '');
}
