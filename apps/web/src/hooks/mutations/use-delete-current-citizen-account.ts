"use client";

import { apiDelete } from "@/api";
import { AUTH_RSA_PUBLIC_KEY_PEM, BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { DeleteCurrentCitizenAccountRequest } from "@workspace/types";
import { encryptAuthValue } from "@workspace/utils";

export function useDeleteCurrentCitizenAccount() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ password }: { password: string }) => {
      const body: DeleteCurrentCitizenAccountRequest = {
        password: await encryptAuthValue(password, AUTH_RSA_PUBLIC_KEY_PEM),
      };

      const response = await apiDelete<
        null,
        DeleteCurrentCitizenAccountRequest
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.DELETE_CURRENT_USER_ACCOUNT,
        lang,
        body,
      });

      return response;
    },
  });
}
