import express from "express";
import * as categoryController from "./category.controller";
import { validateQuery } from "@/middleware/query-validator";
import { basicListQuery } from "@/shared/schemas";

export const categoryRouter = express.Router();

categoryRouter.get("/all", categoryController.list);

categoryRouter.get("/", categoryController.pagList);

categoryRouter.get("/admin/", validateQuery(basicListQuery) , categoryController.PagAdminList)
