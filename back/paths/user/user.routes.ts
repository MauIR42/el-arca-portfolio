import express from "express";
import * as userController from "./user.controller";
import { validateQuery } from "@/middleware/query-validator";
import { userQuery } from "./user.schemas";

export const userRouter = express.Router();

userRouter.post("/", express.json(), validateQuery(userQuery, "body"), userController.createUser);
// userRouter.get("/:userId", express.json(), userController.user);
