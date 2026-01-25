import { setCookieAction } from "@/actions";
import { PreservedKeys } from "@workspace/constants";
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

          await setCookieAction(PreservedKeys.ACCESS_TOKEN, accessToken);
          await setCookieAction(PreservedKeys.REFRESH_TOKEN, refreshToken);

          return {
            accessToken,
            refreshToken,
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
  // callbacks: {
  //   // called after the authorize function is finished
  //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
  //   jwt: async ({ token, user }: { token: any; user: any }) => {
  //     if (user) {
  //       return {
  //         ...token,
  //         ...user,
  //       };
  //     }

  //     return token;
  //   },
  //   // called after the jwt function is finished
  //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
  //   session: ({ session, token }: { session: any; token: any }) => {
  //     // eslint-disable-next-line @typescript-eslint/no-unused-vars
  //     const { sub, image, ...restToken } = token;

  //     return {
  //       ...session,
  //       user: {
  //         ...session.user,
  //         ...restToken,
  //       },
  //       // eslint-disable-next-line @typescript-eslint/no-explicit-any
  //     } as any;
  //   },
  // },
});
