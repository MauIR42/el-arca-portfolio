import type { RequestHandler } from "express";
import type z from "zod";
import express from "express";
import { authorize } from "@/middleware/authorizer";
import { validateQuery } from "@/middleware/query-validator";
import type { tagTable } from "@/db/schema";
import type { AnyPgTable, PgTableWithColumns } from "drizzle-orm/pg-core";
import type { TableConfig } from "drizzle-orm";

type CatalogController = {
  list: RequestHandler;
  create: RequestHandler;
  update: RequestHandler;
  remove: RequestHandler;
};

type CatalogConfig = {
  controller: CatalogController;
  createSchema: z.ZodType;
  updateSchema: z.ZodType;
  permissions: {
    read: string;
    create: string;
    update: string;
    delete: string;
  };
  // table: AnyPgTable
};

export function createCatalogRouter(config: CatalogConfig) {
  const router = express.Router();

  const { controller, permissions } = config;

  router.get(
    "/all",
    authorize([permissions.read]),
    controller.list
  );

  router.post(
    "/",
    authorize([permissions.create]),
    express.json(),
    validateQuery(config.createSchema, "body"),
    controller.create
  );

  router.patch(
    "/:id",
    authorize([permissions.update]),
    express.json(),
    validateQuery(config.updateSchema, "body"),
    controller.update
  );

  router.delete(
    "/:id",
    authorize([permissions.delete]),
    controller.remove
  );

  return router;
}