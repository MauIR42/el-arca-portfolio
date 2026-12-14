import type { NextFunction, Request, Response } from "express";
import * as userService from "./user.service";

export async function createUser(_req: Request, res: Response, next: NextFunction) {
  // const {...} = res.locals.validatedQuery;
  const queries = res.locals.validatedQuery;
  const userResponse = await userService.createUser(queries);

  res.json(userResponse)
}
