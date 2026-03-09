"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { TransferToResearcherSchema } from "@/schemas";

export function useRequestTransferToResearcher() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      data,
      attachment,
    }: {
      data: TransferToResearcherSchema;
      attachment: File;
    }): Promise<CustomResponse<unknown>> => {
      const formData = new FormData();
      formData.append("reason", data.reason);
      formData.append("acknowledgement", String(data.acknowledgement));
      formData.append("attachment", attachment);

      const response = await apiPost<unknown, FormData>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.REQUEST_TRANSFER_TO_RESEARCHER,
        lang,
        body: formData,
        isFormData: true,
      });

      return response;
    },
  });
}
