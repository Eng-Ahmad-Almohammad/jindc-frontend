"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export type ResendOtpPayload = {
  email: string;
};

export function useResendOtp({ entry }: { entry: "register" | "login" }) {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ payload }: { payload: ResendOtpPayload }) => {
      const response = await apiPost<
        CustomResponse<Record<string, unknown>>,
        ResendOtpPayload
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint:
          entry === "register"
            ? BackendEndpoints.RESEND_REGISTER_OTP
            : BackendEndpoints.RESEND_LOGIN_OTP,
        lang,
        body: payload,
        withAuth: false,
      });

      return response;
    },
  });
}
