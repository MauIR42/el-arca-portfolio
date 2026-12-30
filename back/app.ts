import express, { type Express, type Request, type Response } from 'express';
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { productRouter } from './paths/product/product.routes.ts';
import { tagConfig, tagRouter } from './paths/tag/tag.routes.ts';
import { categoryConfig, categoryRouter } from './paths/category/category.routes.ts';
import { contactRouter } from './paths/contact/contact.routes.ts';
import { authRouter } from './paths/auth/auth.routes.ts';
import session from 'express-session';
import connectPgSimple from 'connect-pg-simple';
import pg from 'pg';
import { userRouter } from './paths/user/user.routes.ts';
import { errorHandler } from './middleware/error-handler.ts';
import { createCatalogRouter } from './shared/catalog-dynamic-router.ts';
import { materialConfig } from './paths/material/material.routes.ts';

 
const { Pool } = pg;

const pgPool = new Pool({
  connectionString: process.env.DATABASE_URL!,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
  maxLifetimeSeconds: 60,
})

const PgSession = connectPgSimple(session);


export const app: Express = express();

app.use((req, res, next) => {
  res.on("finish", () => {
    console.log(`${req.method} ${req.path} → ${res.statusCode}`);
  });

  next();
});

app.use(session({
    store: new PgSession({
       pool: pgPool,
      createTableIfMissing: true,

    }),
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,
    cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24,
  },
}))

app.use("/api/v1/product", productRouter);
app.use("/api/v1/category", createCatalogRouter(categoryConfig));
app.use("/api/v1/tag", createCatalogRouter(tagConfig));
app.use("/api/v1/material", createCatalogRouter(materialConfig));
app.use("/api/v1/contact", contactRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/user", userRouter);

app.use(errorHandler);