import type { Request, Response } from "express";
import * as authService from "./auth.service";

export async function auth(_req: Request, res: Response) {
  let {username, password} = res.locals;
  const authResponse = await authService.auth(username, password);
  res.json(authResponse);
}
