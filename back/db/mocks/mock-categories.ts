import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm';
import { categoryTable } from '../schema.ts';


const db = drizzle(process.env.DATABASE_URL!);

async function main() {
  const category: typeof categoryTable.$inferInsert[] = [{
    name: "Muebles",
    slug: "furniture"
  },{
    name: "Manualidades",
    slug: "furniture"
  }]
  ;
  await db.insert(categoryTable).values(category);
//   console.log('New user created!')
//   const categories = await db.select().from(categoryTable);
//   console.log('Getting all users from the database: ', categories)
//   await db
//     .update(categoryTable)
//     .set({
//       name: "muebles"
//     })
//     .where(eq(categoryTable.slug, category.slug));
//   console.log('User info updated!')
//   await db.delete(categoryTable).where(eq(categoryTable.slug, category.slug));
//   console.log('User deleted!')
}
main();