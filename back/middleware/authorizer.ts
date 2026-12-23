import { ForbiddenError, UnauthorizedError } from "@/shared/errors";
import { failure } from "@/shared/response";
import type { RequestHandler } from "express";
// import { permission } from "node:process";


export function authorize(permissions: string[]): RequestHandler{
    return (req, res, next) => {
        const user = req.session.user;
        if(!user){
            throw new UnauthorizedError();
        }
        else{
            permissions.forEach( perm => {
                if(!user.permissions.includes(perm)){
                    throw new ForbiddenError()
                }
            })
        }
        next();
    }
}