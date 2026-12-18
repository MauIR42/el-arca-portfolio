import type { NextFunction, Request, Response } from "express";
import * as authService from "./auth.service";
import { success, type ApiRes } from "@/shared/response";
import type { Auth } from "@el-arca/shared/types/auth";

export function me(req: Request, res: ApiRes<Auth>) {
  const user = req.session.user;
  console.log(user);
  res.set("Cache-Control", "private, no-store");
  if (!user) {
    res.json(success<Auth>({ authenticated: false }));
    return;
  }
  
  res.json(success<Auth>({ authenticated: true, user }));
}

export async function auth(_req: Request, res: ApiRes<Auth>, next: NextFunction) {
  const {username, password} = res.locals.validatedQuery;
  const authResponse = await authService.auth(username, password);
  if(authResponse){
    _req.session.regenerate(function (err) {
      if (err) return next(err);
      _req.session.user = authResponse;
      _req.session.save(function (err) {
        if (err) return next(err);
        res.json(success({
          authenticated: true,
          user: _req.session.user!
        }));
      });
    });
  }
}

export async function logout(_req: Request, res: Response) {
  await _req.session.destroy(function(err) {
    res.clearCookie("connect.sid", { path:"/"})
    res.statusCode = 200
    res.json(success(null,"sesión cerrada"))
    
  })
}
