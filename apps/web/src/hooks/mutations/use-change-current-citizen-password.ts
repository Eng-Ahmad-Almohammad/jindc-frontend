"use client";

import { BASE_BACKEND_API } from "@/constants";
import { ProfileResetPasswordSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { encryptAuthValue } from "@workspace/utils";

type ChangeCurrentCitizenPasswordRequest = {
  old_password: string;
  new_password: string;
};

export function useChangeCurrentCitizenPassword() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      data,
    }: {
      data: ProfileResetPasswordSchema;
    }) => {
      const body: ChangeCurrentCitizenPasswordRequest = {
        old_password: await encryptAuthValue(data.currentPassword),
        new_password: await encryptAuthValue(data.newPassword),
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

