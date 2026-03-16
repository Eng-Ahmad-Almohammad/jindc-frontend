"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Department } from "@workspace/types";
import { DepartmentFormSchema } from "@/schemas";

export function useCreateDepartment() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      data,
    }: {
      data: DepartmentFormSchema;
    }): Promise<CustomResponse<Department>> => {
      const response = await apiPost<Department, DepartmentFormSchema>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_DEPARTMENT,
        lang,
        body: data,
      });

      return response;
    },
  });
}
