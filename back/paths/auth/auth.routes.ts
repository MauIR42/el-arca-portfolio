import express from "express";
import * as authController from "./auth.controller";
import { validateQuery } from "@/middleware/query-validator";
import { authQuery } from "./auth.schemas";

export const authRouter = express.Router();


authRouter.post("/login", express.json(), validateQuery(authQuery, "body"), authController.auth);
authRouter.get("/me", authController.me);
authRouter.post("/logout", authController.logout);
