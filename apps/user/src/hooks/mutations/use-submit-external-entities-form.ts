"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export type SubmitExternalEntitiesFormParams = {
  note: string;
  template_files: File[];
  liaison_officer_role: string;
  directorate: string;
};

export function useSubmitExternalEntitiesForm() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      note,
      template_files,
      liaison_officer_role,
      directorate,
    }: SubmitExternalEntitiesFormParams) => {
      const formData = new FormData();
      formData.append("note", note);
      formData.append("liaison_officer_role", liaison_officer_role);
      formData.append("directorate", directorate);
      template_files.forEach((file) => {
        formData.append("template_files", file);
      });

      return apiPost<unknown, FormData>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_EXTERNAL_ENTITY,
        lang,
        body: formData,
        isFormData: true,
      });
    },
  });
}
