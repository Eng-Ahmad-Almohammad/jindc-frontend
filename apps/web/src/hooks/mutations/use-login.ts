"use client";

import { AUTH_RSA_PUBLIC_KEY_PEM, BASE_BACKEND_API } from "@/constants";
import { SignInSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { encryptAuthValue } from "@workspace/utils";

export type LoginResponse = {
  message?: string;
  token?: string;
  email?: string;
  requires_otp?: boolean;
};

export function useLogin() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: SignInSchema }) => {
      const encryptedPassword = await encryptAuthValue(
        data.password,
        AUTH_RSA_PUBLIC_KEY_PEM,
      );

      const body = {
        ...data,
        password: encryptedPassword,
      };

      const response = await apiPost<LoginResponse, typeof body>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.LOGIN_EMAIL,
        lang,
        body,
        withAuth: false,
      });

      return response;
    },
  });
}
