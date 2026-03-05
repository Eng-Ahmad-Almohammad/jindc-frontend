"use client";

import { BASE_BACKEND_API } from "@/constants";
import { ForgotPasswordSchema } from "@/schemas";
import { AuthPurpose } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export type ForgotPasswordPayload = ForgotPasswordSchema;

/** Sends forgot password request to backend. On success, user should be navigated to OTP page with PASSWORD_RESET purpose. */
export function useForgotPassword() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: ForgotPasswordPayload }) => {
      const response = await apiPost<
        CustomResponse<Record<string, unknown>>,
        ForgotPasswordPayload & { purpose: AuthPurpose }
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.RESEND_OTP,
        lang,
        body: { ...data, purpose: AuthPurpose.PASSWORD_RESET },
        withAuth: false,
      });

      return response;
    },
  });
}
