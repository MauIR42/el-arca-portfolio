import { z } from "zod";
export const idSchema = z.coerce.number().int().positive();

export type ValidationResult =
    | { ok: true }
    | { ok: false; fieldErrors: Partial<Record<string, string[]>> };