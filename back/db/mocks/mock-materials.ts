import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { categoryTable, materialTable } from '../schema.ts';


const db = drizzle(process.env.DATABASE_URL!);

async function main() {
  const category: typeof materialTable.$inferInsert[] = [{
    name: "mdf"
  },{
    name:"pino"
  },
  {
    name: "cedro"
  }]
  ;
  await db.insert(materialTable).values(category);
}
main();