"use client";

import { AUTH_RSA_PUBLIC_KEY_PEM, BASE_BACKEND_API } from "@/constants";
import { SignUpApiPayload } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { encryptAuthValue } from "@workspace/utils";

export function useRegister() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: SignUpApiPayload }) => {
      const { first_name, last_name, password, ...rest } = data;

      const body = {
        ...rest,
        password: await encryptAuthValue(password, AUTH_RSA_PUBLIC_KEY_PEM),
        full_name: `${first_name} ${last_name}`,
      };

      const response = await apiPost<
        CustomResponse<{
          message: string;
          requires_verification: boolean;
        }>,
        typeof body
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.REGISTER,
        lang,
        body,
        withAuth: false,
      });

      return response;
    },
  });
}
