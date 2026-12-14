import type { NextFunction, Request, Response } from "express";
import * as authService from "./auth.service";

export async function auth(_req: Request, res: Response, next: NextFunction) {
  const {username, password} = res.locals.validatedQuery;
  const authResponse = await authService.auth(username, password);
  if(authResponse){
    _req.session.regenerate(function (err) {
      if (err) return next(err);

      // store user information in session, typically a user id
      // _req.session.user = _req.body.user;
      _req.session.user = {
        id: 1,
        email: "test@gmail.com",
        name: "test"
      };

      // save the session before redirection to ensure page
      // load does not happen before session is saved
      _req.session.save(function (err) {
        if (err) return next(err);
        res.json({
          authenticated: true,
          user: _req.session.user
        });
      });
    });
  }
}
