
import { validateQuery } from '@/middleware/query-validator';
import { contactOrderQuery } from './contact.schemas';
import express from 'express';
import * as contactController from './contact.controller';

export const contactRouter = express.Router();


contactRouter.post("/email", express.json(), validateQuery(contactOrderQuery, "body") , contactController.sendFirstContact)