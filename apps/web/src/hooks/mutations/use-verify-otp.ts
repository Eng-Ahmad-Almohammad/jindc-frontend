"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export type VerifyOtpPayload = {
  email: string;
  code: string;
};

export function useVerifyOtp({ entry }: { entry: "register" | "login" }) {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ payload }: { payload: VerifyOtpPayload }) => {
      const response = await apiPost<
        CustomResponse<Record<string, unknown>>,
        VerifyOtpPayload
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint:
          entry === "register"
            ? BackendEndpoints.VERIFY_REGISTER_OTP
            : BackendEndpoints.VERIFY_LOGIN_OTP,
        lang,
        body: payload,
        withAuth: false,
      });

      return response;
    },
  });
}
