/* src/content.config.ts */
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const paginas = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/paginas" }),
  schema: z.object({
    title: z.string().optional().default("Sin título"),
    slug: z.string().optional(),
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
    slug: z.string().optional(),
    nombre: z.string(),
    avatar: z.string(),
    bio: z.string(),
    tema: z.object({
      fondoPrincipal: z.string().default('#050505'),
      fondoTarjeta: z.string().default('#0f0f0f'),
      overlayOpacidad: z.number().min(0).max(1).default(0.65),
      textoPrincipal: z.string().default('#ffffff'),
      textoSecundario: z.string().default('#d4d4d8'),
      acento: z.string().default('#39ff14'),
      gradienteInicio: z.string().default('#000000'),
      gradienteFin: z.string().default('#18181b'),
    }),
    redes: z
      .array(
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
          url: z.string(),
        })
      )
      .default([]),
    contenido: z
      .array(
        z.discriminatedUnion('tipo', [
          z.object({
            tipo: z.literal('musica'),
            plataforma: z.enum(['spotify', 'apple', 'amazon']),
            titulo: z.string(),
            url: z.string(),
          }),
          z.object({
            tipo: z.literal('enlace'),
            titulo: z.string(),
            url: z.string(),
          }),
          z.object({
            tipo: z.literal('video'),
            plataforma: z.enum(['youtube', 'tiktok', 'instagram', 'facebook']),
            titulo: z.string().optional(),
            url: z.string(),
            formato: z.enum(['horizontal', 'vertical']).optional(),
          }),
        ])
      )
      .optional(),
    enlacesExtra: z
      .array(
        z.object({
          titulo: z.string(),
          url: z.string(),
        })
      )
      .default([]),
    videos: z
      .array(
        z.object({
          plataforma: z.enum(['youtube', 'tiktok', 'instagram', 'facebook']),
          titulo: z.string().optional(),
          url: z.string(),
          formato: z.enum(['horizontal', 'vertical']).optional(),
        })
      )
      .default([]),
  }),
});

const musica = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/musica" }),
  schema: z.object({
    slug: z.string().optional(),
    portada: z.string(),
    etiqueta: z.string().default('SENCILLO'),
    fechaLanzamiento: z.string(),
    titulo: z.string(),
    subtituloArtista: z.string(),
    tema: z.object({
      fondoPrincipal: z.string().default('#050505'),
      fondoTarjeta: z.string().default('#0f0f0f'),
      overlayOpacidad: z.number().min(0).max(1).default(0.65),
      textoPrincipal: z.string().default('#ffffff'),
      textoSecundario: z.string().default('#d4d4d8'),
      acento: z.string().default('#39ff14'),
      gradienteInicio: z.string().default('#000000'),
      gradienteFin: z.string().default('#18181b'),
    }),
    contenido: z
      .array(
        z.discriminatedUnion('tipo', [
          z.object({
            tipo: z.literal('tienda'),
            plataforma: z.enum([
              'spotify',
              'apple',
              'amazon',
              'youtube_music',
              'deezer',
              'tidal',
              'soundcloud',
              'bandcamp',
              'otra',
            ]),
            titulo: z.string(),
            url: z.string(),
          }),
          z.object({
            tipo: z.literal('enlace'),
            titulo: z.string(),
            url: z.string(),
          }),
          z.object({
            tipo: z.literal('video'),
            plataforma: z.enum(['youtube', 'tiktok', 'instagram', 'facebook']),
            titulo: z.string().optional(),
            url: z.string(),
            formato: z.enum(['horizontal', 'vertical']).optional(),
          }),
        ])
      )
      .default([]),
    artistas: z
      .array(
        z.object({
          nombre: z.string(),
          avatar: z.string(),
          redes: z
            .array(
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
                url: z.string(),
              })
            )
            .default([]),
        })
      )
      .default([]),
  }),
});

export const collections = {
  paginas,
  blog,
  biolinks,
  musica,
};