import express from "express";
import * as authController from "./auth.controller";
import { validateQuery } from "@/middleware/query-validator";
import { authQuery } from "./auth.schemas";

export const authRouter = express.Router();

authRouter.get("/", express.json(), validateQuery(authQuery, "body"), authController.auth);
