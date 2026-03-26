"use client";

import { BASE_BACKEND_API } from "@/constants";
import { BackendEndpoints } from "@workspace/constants";
import { apiPost } from "@workspace/api";
import { useMutation } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";

type CaptchaResponseData = {
  captcha_key: string;
  captcha_image: string;
  image_type: string;
  image_decode: string;
};

export function useGetCaptcha() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async () => {
      const response = await apiPost<
        CaptchaResponseData,
        void
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CAPTCHA,
        lang,
        withAuth: false,
      });

      return response;
    },
  });
}

