/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unsafe-optional-chaining */
import { setCookieAction } from "@/actions";
import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { BackendEndpoints, PreservedKeys } from "@workspace/constants";
import { LangKey } from "@workspace/i18n";
import { AuthUser } from "@workspace/types";
import { jwtDecode } from "jwt-decode";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        accessToken: { label: "accessToken" },
        refreshToken: { label: "refreshToken" },
      },
      async authorize(credentials) {
        try {
          const accessToken = credentials?.accessToken as string;
          const refreshToken = credentials?.refreshToken as string;

          if (!accessToken || !refreshToken) {
            return null;
          }

          await setCookieAction({
            key: PreservedKeys.ACCESS_TOKEN,
            value: accessToken,
          });
          await setCookieAction({
            key: PreservedKeys.REFRESH_TOKEN,
            value: refreshToken,
          });

          const decodedToken = jwtDecode(accessToken);

          return {
            accessToken,
            refreshToken,
            ...decodedToken,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
          } as any;
        } catch (error) {
          // Only catch unexpected errors and log them
          console.error("Unexpected error in authorize:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    // called after the authorize function is finished
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    jwt: async ({ token, user }: { token: any; user: any }) => {
      if (user?.user_id) {
        // check if the user exist
        const userResponse = await apiGet<AuthUser>({
          baseUrl: BASE_BACKEND_API,
          endpoint: BackendEndpoints.GET_CURRENT_USER_PROFILE,
          lang: LangKey.ARABIC,
        });

        // if the user exists, continue to sign-in
        if (userResponse?.data) {
          const { roles, effective_permissions, ...rest } = userResponse?.data;

          return {
            ...token,
            ...user,
            ...rest,
          };
        }
      }

      return { ...token, ...user };
    },
    // called after the jwt function is finished
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    session: async ({ session, token }: { session: any; token: any }) => {
      const userResponse = await apiGet<AuthUser>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_CURRENT_USER_PROFILE,
        lang: LangKey.ENGLISH,
      });

      if (userResponse?.data) {
        const { roles, effective_permissions, ...rest } = userResponse?.data;

        return {
          ...session,
          user: {
            ...session.user,
            ...token,
            ...rest,
          },
        };
      }

      return {
        ...session,
        user: {
          ...session.user,
          ...token,
        },
      };
    },
  },
});
