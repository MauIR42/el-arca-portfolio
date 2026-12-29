import type { RequestHandler } from "express";
import type z from "zod";
import express from "express";
import { authorize } from "@/middleware/authorizer";
import { validateQuery } from "@/middleware/query-validator";
import type { tagTable } from "@/db/schema";
import type { AnyPgColumn, AnyPgTable, PgTableWithColumns } from "drizzle-orm/pg-core";
import type { TableConfig } from "drizzle-orm";
import { GenericRepositoryBuilder, type RepositoryTable } from "@/paths/generic/generic.repository";
import { GenericControllerBuilder } from "@/paths/generic/generic.controller";
import { GenericServiceBuilder } from "@/paths/generic/generic.service";
// import type { repositoryOptions } from "@/paths/contact/contact.schemas";


export type CatalogConfig<T extends RepositoryTable > = {
  controller?: GenericControllerBuilder<T>;
  createSchema: z.ZodType;
  updateSchema: z.ZodType;
  queryList: z.ZodType;
  permissions: {
    read: string;
    create: string;
    update: string;
    delete: string;
  };
  table: T,
  service?: GenericServiceBuilder<T>,
  repository?: GenericRepositoryBuilder<T>
};



export function createCatalogRouter<T extends RepositoryTable>(config: CatalogConfig<T>) {
  const router = express.Router();

  let { controller, permissions, table, service, repository  } = config;

  if(!controller){
    console.log("no está, se crea dinamicamente")
    repository ??= new GenericRepositoryBuilder(table)
    service ??= new GenericServiceBuilder(repository)
    controller = new GenericControllerBuilder(service)
    console.log(controller)
    console.log(service)
  }




  router.get(
    "/all",
    controller!.list
  );

  router.get("/", controller.pagList);

  router.get("/admin/", authorize([permissions.read]), 
  validateQuery(config.queryList) , 
  controller.PagAdminList);

  router.post(
    "/",
    authorize([permissions.create]),
    express.json(),
    validateQuery(config.createSchema, "body"),
    controller!.create
  );

  router.patch(
    "/:id",
    authorize([permissions.update]),
    express.json(),
    validateQuery(config.updateSchema, "body"),
    controller!.patch
  );  

  router.delete(
    "/:id",
    authorize([permissions.delete]),
    controller!.doDelete
  );

  return router;
}