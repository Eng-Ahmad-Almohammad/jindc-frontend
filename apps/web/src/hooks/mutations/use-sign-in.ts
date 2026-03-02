"use client";

import { BASE_BACKEND_API } from "@/constants";
import { SignInSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export type LoginResponse = {
  access_token?: string;
  refresh_token?: string;
};

export function useSignIn() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: SignInSchema }) => {
      const response = await apiPost<
        CustomResponse<LoginResponse>,
        SignInSchema
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.LOGIN_EMAIL,
        lang,
        body: data,
        withAuth: false,
      });

      return response;
    },
  });
}
