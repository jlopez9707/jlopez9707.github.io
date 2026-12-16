import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Proyectos / casos de estudio.
 * Para añadir uno: crea src/content/projects/<slug>.<es|en>.md
 * (mismo <slug> en ambos idiomas). Ver README.
 */
const projects = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/projects',
    // id = nombre de archivo sin extensión, p. ej. "mi-proyecto.es"
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      lang: z.enum(['es', 'en']),
      stack: z.array(z.string()).default([]),
      cover: image().optional(),
      /** Capturas que se muestran bajo el texto. `phone` = capturas verticales de móvil. */
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      galleryLayout: z.enum(['desktop', 'phone']).default('desktop'),
      demo: z.url().optional(),
      repo: z.url().optional(),
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
