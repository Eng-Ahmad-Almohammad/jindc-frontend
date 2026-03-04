"use client";

import { BASE_BACKEND_API } from "@/constants";
import { ResetPasswordSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export type ResetPasswordPayload = ResetPasswordSchema & { token: string };

export function useResetPassword() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      data,
      token,
    }: {
      data: ResetPasswordSchema;
      token: string;
    }) => {
      const response = await apiPost<
        CustomResponse<Record<string, unknown>>,
        ResetPasswordPayload
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.RESET_PASSWORD,
        lang,
        body: { ...data, token },
        withAuth: false,
      });

      return response;
    },
  });
}
