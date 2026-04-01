"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export type SubmitExternalEntitiesFormParams = {
  notes: string;
  files: File[];
  role_id: string;
  directorate_id: string;
};

export function useSubmitExternalEntitiesForm() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      notes,
      files,
      role_id,
      directorate_id,
    }: SubmitExternalEntitiesFormParams) => {
      const formData = new FormData();
      formData.append("notes", notes);
      formData.append("role_id", role_id);
      formData.append("directorate_id", directorate_id);
      files.forEach((file) => {
        formData.append("files", file);
      });

      return apiPost<unknown, FormData>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.POST_EXTERNAL_ENTITIES_FORMS,
        lang,
        body: formData,
        isFormData: true,
      });
    },
  });
}
