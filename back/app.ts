import express, { type Express, type Request, type Response } from 'express';
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { productRouter } from './paths/product/product.routes.ts';
import { tagRouter } from './paths/tag/tag.routes.ts';
const db = drizzle(process.env.DATABASE_URL!);


export const app: Express = express();

app.use("/api/v1/product", productRouter);
// app.use("/api/v1/admin/products", adminProductsRouter);

// app.use("/api/v1/category", categoryRouter);
app.use("/api/v1/tag", tagRouter);
