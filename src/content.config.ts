/* src/content.config.ts */
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const paginas = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/paginas" }),
  schema: z.object({
    title: z.string().optional().default("Sin título"),
    description: z.string().optional().default(""),
    pubDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string().optional().default("Sin título"),
    description: z.string().optional().default(""),
    author: z.string().optional(),
    category: z.string().optional(),
    pubDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
  }),
});

const biolinks = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/biolinks" }),
  schema: z.object({
    nombre: z.string(),
    avatar: z.string(),
    bio: z.string(),
    tema: z.object({
      fondoPrincipal: z.string().default('#080b12'),
      fondoTarjeta: z.string().default('#0d121d'),
      overlayOpacidad: z.number().min(0).max(1).default(0.6),
      textoPrincipal: z.string().default('#ffffff'),
      textoSecundario: z.string().default('#cbd5e1'),
      acento: z.string().default('#38bdf8'),
      gradienteInicio: z.string().default('#0f172a'),
      gradienteFin: z.string().default('#1e293b'),
    }),
    redes: z.array(
      z.object({
        plataforma: z.enum([
          'instagram',
          'tiktok',
          'facebook',
          'youtube',
          'x',
          'spotify',
          'apple',
          'amazon',
          'snapchat',
          'whatsapp',
          'threads',
          'linkedin',
        ]),
        titulo: z.string(),
        url: z.string().url(),
      })
    ).default([]),
    enlacesExtra: z.array(
      z.object({
        titulo: z.string(),
        url: z.string().url(),
      })
    ).default([]),
    videos: z.array(
      z.object({
        plataforma: z.enum(['youtube', 'tiktok', 'instagram', 'facebook']),
        titulo: z.string().optional(),
        url: z.string().url(),
        formato: z.enum(['horizontal', 'vertical']).optional(),
      })
    ).default([]),
  }),
});

export const collections = {
  paginas,
  blog,
  biolinks,
};