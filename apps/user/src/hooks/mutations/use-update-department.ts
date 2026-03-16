"use client";

import { apiPatch } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Department } from "@workspace/types";
import { DepartmentFormSchema } from "@/schemas";

export function useUpdateDepartment() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      departmentId,
      data,
    }: {
      departmentId: string;
      data: DepartmentFormSchema;
    }): Promise<CustomResponse<Department>> => {
      const response = await apiPatch<Department, DepartmentFormSchema>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_DEPARTMENT,
        lang,
        endpointReplacements: { DEPARTMENT_ID: departmentId },
        body: data,
      });

      return response;
    },
  });
}
