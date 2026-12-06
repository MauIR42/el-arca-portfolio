import 'dotenv/config';
import { and, eq, inArray, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { categoryTable, productTable, productTagsTable, tagTable } from '../schema.ts';

const folderTags = {
  libretas: 'libretas',
  organizador: 'organizador',
  'organizador con cajon': 'organizador-con-cajon',
} as const;

const topics = ['Animales', 'Escuela', 'Muñecas'] as const;

const products = [
  {
    folder: 'libretas', topic: 'Animales',
    name: 'Libreta lavanda Chapis con mariposas',
    description: 'Libreta de espiral con portada lavanda de borde ondulado, mariposas naranjas, flores pequeñas y el nombre Chapis.',
  },
  {
    folder: 'libretas', topic: 'Animales',
    name: 'Libreta rosa Lety con mariposas',
    description: 'Libreta de espiral con portada rosa de borde ondulado, mariposas moradas y el nombre Lety.',
  },
  {
    folder: 'libretas', topic: 'Escuela',
    name: 'Juego de cuatro libretas escolares de colores',
    description: 'Cuatro libretas de espiral con portadas negra, verde, rosa y turquesa, figuras infantiles y detalles decorativos.',
  },
  {
    folder: 'libretas', topic: 'Muñecas',
    name: 'Juego de cuatro libretas personalizadas con muñecas',
    description: 'Cuatro libretas de espiral en lavanda, azul claro, rosa y turquesa, con figuras de muñecas y nombres en la portada.',
  },
  {
    folder: 'libretas', topic: 'Muñecas',
    name: 'Juego de tres libretas rosas con muñecas',
    description: 'Tres libretas de espiral con portadas rosas de borde ondulado y figuras de muñecas con accesorios de colores.',
  },
  {
    folder: 'organizador', topic: 'Muñecas',
    name: 'Organizador azul con niña y margaritas',
    description: 'Organizador azul claro con bandejas escalonadas, un compartimento lateral abierto y un frente decorado con una niña y margaritas.',
  },
  {
    folder: 'organizador', topic: 'Animales',
    name: 'Organizador azul con abeja',
    description: 'Organizador azul claro con bandejas escalonadas, un compartimento lateral abierto y una abeja amarilla en el frente.',
  },
  {
    folder: 'organizador', topic: 'Escuela',
    name: 'Organizador lavanda con regla y transportador',
    description: 'Organizador lavanda con bandejas escalonadas, compartimento lateral abierto y figuras de una regla amarilla y un transportador rosa.',
  },
  {
    folder: 'organizador', topic: 'Animales',
    name: 'Organizador rosa con abeja amarilla',
    description: 'Organizador rosa con bandejas escalonadas, compartimento lateral abierto y un frente decorado con una abeja amarilla y flores pequeñas.',
  },
  {
    folder: 'organizador con cajon', topic: 'Escuela',
    name: 'Organizador naranja y amarillo Miss Dalila',
    description: 'Organizador de escritorio naranja con bandejas amarillas, espacios superiores pequeños, un compartimento lateral alto y una figura de lápiz.',
  },
  {
    folder: 'organizador con cajon', topic: 'Animales',
    name: 'Organizador de escritorio rosa con abeja',
    description: 'Organizador rosa con bandejas al lado izquierdo, un compartimento lateral alto y una abeja amarilla en el frente.',
  },
  {
    folder: 'organizador con cajon', topic: 'Escuela',
    name: 'Organizador de escritorio turquesa y lavanda',
    description: 'Organizador turquesa con bandejas lavanda, un compartimento alto a la izquierda y pequeños adornos en el frente.',
  },
  {
    folder: 'organizador con cajon', topic: 'Escuela',
    name: 'Organizador rosa Mtra. Laura con cajón',
    description: 'Organizador rosa con bandejas, un cajón inferior con el texto Mtra. Laura y un compartimento lateral decorado con una figura de niña.',
  },
] satisfies {
  folder: keyof typeof folderTags;
  topic: (typeof topics)[number];
  name: string;
  description: string;
}[];

const defaults = {
  categoryId: 4,
  dimensions: { width: 10, height: 10, depth: 10, unit: 'cm' },
  minimumQuantity: 1,
  basePrice: 120,
  active: true,
} satisfies Partial<typeof productTable.$inferInsert>;

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error('DATABASE_URL is required to seed mock products.');

  const db = drizzle(databaseUrl);
  try {
    await db.transaction(async (tx) => {
      const [category] = await tx.select({ id: categoryTable.id })
        .from(categoryTable)
        .where(eq(categoryTable.id, defaults.categoryId));
      if (!category) throw new Error('Category ID 4 must exist before seeding mock products.');

      // Serialize seed runs because the current schema does not enforce unique tag slugs.
      await tx.execute(sql`LOCK TABLE "tag" IN SHARE ROW EXCLUSIVE MODE`);
      const tags = [
        ...Object.entries(folderTags).map(([name, slug]) => ({ name, slug, active: true })),
        ...topics.map((name) => ({ name, slug: name, active: true })),
      ];
      const existingTags = await tx.select({ id: tagTable.id, slug: tagTable.slug })
        .from(tagTable)
        .where(inArray(tagTable.slug, tags.map(({ slug }) => slug)))
        .orderBy(tagTable.id);
      const tagIds = new Map<string, number>();
      for (const tag of existingTags) {
        if (!tagIds.has(tag.slug)) tagIds.set(tag.slug, tag.id);
      }
      const missingTags = tags.filter(({ slug }) => !tagIds.has(slug));
      if (missingTags.length) {
        const insertedTags = await tx.insert(tagTable).values(missingTags)
          .returning({ id: tagTable.id, slug: tagTable.slug });
        for (const { slug, id } of insertedTags) tagIds.set(slug, id);
      }

      for (const { folder, topic, name, description } of products) {
        const [existing] = await tx.select({ id: productTable.id })
          .from(productTable)
          .where(and(eq(productTable.categoryId, defaults.categoryId), eq(productTable.name, name)))
          .orderBy(productTable.id)
          .limit(1);
        const product = existing ?? (await tx.insert(productTable)
          .values({ ...defaults, name, description })
          .returning({ id: productTable.id }))[0];
        const folderTagId = tagIds.get(folderTags[folder]);
        const topicTagId = tagIds.get(topic);
        if (folderTagId === undefined || topicTagId === undefined) {
          throw new Error(`Missing seed tag for ${name}.`);
        }

        await tx.insert(productTagsTable).values([
          { productId: product.id, tagId: folderTagId },
          { productId: product.id, tagId: topicTagId },
        ]).onConflictDoNothing();
      }
    });
  } finally {
    await db.$client.end();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
