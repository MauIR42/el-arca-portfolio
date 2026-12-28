import express from "express";
import * as categoryController from "./category.controller";
import { validateQuery } from "@/middleware/query-validator";
import { basicListQuery } from "@/shared/schemas";
import { authorize } from "@/middleware/authorizer";
import { catalogSchema } from "@el-arca/shared/schemas/common";

export const categoryRouter = express.Router();

categoryRouter.get("/all", categoryController.list);
categoryRouter.get("/", categoryController.pagList);
categoryRouter.get("/admin/", authorize(["category.read"]), validateQuery(basicListQuery) , categoryController.PagAdminList);
categoryRouter.patch("/:id/", authorize(["category.patch"]), express.json(),validateQuery(catalogSchema, 'body'), categoryController.patch)
categoryRouter.delete("/:id/", authorize(["category.delete"]), categoryController.doDelete)
categoryRouter.post("/", authorize(["category.create"]), express.json(), validateQuery(catalogSchema, 'body'), categoryController.create)
