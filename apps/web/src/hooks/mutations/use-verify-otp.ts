"use client";

import { AUTH_RSA_PUBLIC_KEY_PEM, BASE_BACKEND_API } from "@/constants";
import { AuthPurpose } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { encryptAuthValue } from "@workspace/utils";

export type VerifyOtpPayload = {
  email: string;
  code: string;
};

export function useVerifyOtp({ purpose }: { purpose: AuthPurpose }) {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ payload }: { payload: VerifyOtpPayload }) => {
      const body = {
        ...payload,
        code: await encryptAuthValue(payload.code, AUTH_RSA_PUBLIC_KEY_PEM),
        purpose,
      };

      const response = await apiPost<
        {
          access: string;
          refresh: string;
          reset_token: string;
          token: string;
        },
        typeof body
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.VERIFY_OTP,
        lang,
        body,
        withAuth: false,
      });

      return response;
    },
  });
}
