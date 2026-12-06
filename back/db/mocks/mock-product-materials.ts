import 'dotenv/config';
import { eq, sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { materialTable, productMaterialTable, productTable } from '../schema.ts';

const materialId = 1;

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error('DATABASE_URL is required to seed product materials.');

  const db = drizzle(databaseUrl);
  try {
    await db.transaction(async (tx) => {
      const [material] = await tx.select({ id: materialTable.id })
        .from(materialTable)
        .where(eq(materialTable.id, materialId));
      if (!material) throw new Error(`Material ID ${materialId} must exist before running this seed.`);
      console.log(`
        INSERT INTO ${productMaterialTable} ("product_id", "material_id")
        SELECT ${productTable.id}, ${materialId}
        FROM ${productTable}
        ON CONFLICT ("product_id", "material_id") DO NOTHING
      `)
      await tx.execute(sql`
        INSERT INTO ${productMaterialTable} ("product_id", "material_id")
        SELECT ${productTable.id}, ${materialId}
        FROM ${productTable}
        ON CONFLICT ("product_id", "material_id") DO NOTHING
      `);
    });
  } finally {
    await db.$client.end();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
