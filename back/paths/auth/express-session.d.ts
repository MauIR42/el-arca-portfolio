import "express-session";
import type { UserAuth } from "@el-arca/shared/types/user";

declare module "express-session" {
  interface SessionData {
    user?: UserAuth;
  }
}
