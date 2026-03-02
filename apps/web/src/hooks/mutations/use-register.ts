"use client";

import { BASE_BACKEND_API } from "@/constants";
import { SignUpSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useRegister() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: SignUpSchema }) => {
      const { first_name, last_name, ...rest } = data;

      const response = await apiPost<
        CustomResponse<{
          message: string;
          requires_verification: boolean;
        }>,
        Partial<SignUpSchema>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.REGISTER,
        lang,
        body: {
          ...rest,
          full_name: `${first_name} ${last_name}`,
        },
        withAuth: false,
      });

      return response;
    },
  });
}
