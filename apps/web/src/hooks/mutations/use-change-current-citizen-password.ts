"use client";

import { apiPost } from "@/api";
import { AUTH_RSA_PUBLIC_KEY_PEM, BASE_BACKEND_API } from "@/constants";
import { ProfileResetPasswordSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ChangeCurrentCitizenPasswordRequest } from "@workspace/types";
import { encryptAuthValue } from "@workspace/utils";

export function useChangeCurrentCitizenPassword() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: ProfileResetPasswordSchema }) => {
      const body: ChangeCurrentCitizenPasswordRequest = {
        old_password: await encryptAuthValue(data.currentPassword, AUTH_RSA_PUBLIC_KEY_PEM),
        new_password: await encryptAuthValue(data.newPassword, AUTH_RSA_PUBLIC_KEY_PEM),
      };

      const response = await apiPost<null, ChangeCurrentCitizenPasswordRequest>(
        {
          baseUrl: BASE_BACKEND_API,
          endpoint: BackendEndpoints.CHANGE_CURRENT_USER_PASSWORD,
          lang,
          body,
        },
      );
      return response;
    },
  });
}
