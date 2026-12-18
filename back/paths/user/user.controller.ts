import type { NextFunction, Request, Response } from "express";
import * as userService from "./user.service";
import { success } from "@/shared/response";

export async function createUser(_req: Request, res: Response, next: NextFunction) {
  const queries = res.locals.validatedQuery;
  const userResponse = await userService.createUser(queries);
  res.status(201).json(success(userResponse,"Usuario creado"))
}
