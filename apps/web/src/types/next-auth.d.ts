import { AuthUser } from "@workspace/types";
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session extends DefaultSession {
    expires: string;
    user: AuthUser;
  }
}
