import express from "express";
import * as categoryController from "./category.controller";

export const categoryRouter = express.Router();

categoryRouter.get("/all", categoryController.list);
