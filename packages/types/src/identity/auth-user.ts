import { User } from "@workspace/types";

export type AuthUser = User & {
  sub: string;
  accessToken: string;
  refreshToken: string;
  token_type: "access";
  exp: number;
  iat: number;
  jti: string;
  user_id: string;
  access_context: "EMPLOYEE";
  identity_id: string;
  id: string;
};
