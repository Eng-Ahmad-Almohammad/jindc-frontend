"use client";

import { BASE_BACKEND_API } from "@/constants";
import { AuthPurpose } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export type ResendOtpPayload = {
  email: string;
};

export function useResendOtp({ purpose }: { purpose: AuthPurpose }) {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ payload }: { payload: ResendOtpPayload }) => {
      const response = await apiPost<
        CustomResponse<Record<string, unknown>>,
        ResendOtpPayload & { purpose: AuthPurpose }
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.RESEND_OTP,
        lang,
        body: { ...payload, purpose },
        withAuth: false,
      });

      return response;
    },
  });
}
