import express, { type Express, type Request, type Response } from 'express';
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { productRouter } from './paths/product/product.routes.ts';
import { tagRouter } from './paths/tag/tag.routes.ts';
import { categoryRouter } from './paths/category/category.routes.ts';
import { contactRouter } from './paths/contact/contact.routes.ts';
import { authRouter } from './paths/auth/auth.routes.ts';


export const app: Express = express();

app.use((req, res, next) => {
  res.on("finish", () => {
    console.log(`${req.method} ${req.path} → ${res.statusCode}`);
  });

  next();
});

app.use("/api/v1/product", productRouter);
app.use("/api/v1/category", categoryRouter);
app.use("/api/v1/tag", tagRouter);
app.use("/api/v1/contact", contactRouter);
app.use("/api/v1/auth", authRouter);

