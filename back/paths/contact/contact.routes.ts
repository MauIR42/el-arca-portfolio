
import { validateQuery } from '@/middleware/query-validator';
// import { contactOrderQuery } from './contact.schemas';
import express from 'express';
import * as contactController from './contact.controller';
import { contactOrderSchema } from "@el-arca/shared/schemas/contact";
export const contactRouter = express.Router();


contactRouter.post("/email", express.json(), validateQuery(contactOrderSchema, "body") , contactController.sendFirstContact)