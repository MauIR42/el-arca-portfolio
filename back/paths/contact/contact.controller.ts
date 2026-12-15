import type { NextFunction, Request, Response } from 'express';

import * as contactService from './contact.service'
import type { ContactOrder } from "@el-arca/shared/schemas/contact";

type Locals = {
  validatedQuery: ContactOrder;
};

export async function sendFirstContact(
  _req: Request,
  res: Response<{ status: "accepted" }, Locals>,
  next: NextFunction,
) {
  try {
    await contactService.sendInquiry(res.locals.validatedQuery);
    res.status(200).json({ status: "accepted" });
  } catch (error) {
    next(error);
  }
}
