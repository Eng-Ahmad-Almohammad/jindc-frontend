"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { TransferToResearcherSchema } from "@/schemas";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

import { useGetInstructions } from "../queries";

export function useRequestTransferToResearcher() {
  const { lang } = useI18n();
  const queryClient = useQueryClient();

  const { data: instructions } = useGetInstructions();

  const transferToResearcherInstruction = instructions?.data?.find(
    (instruction) => instruction?.service === "transfer_to_researcher",
  );

  return useMutation({
    mutationFn: async ({
      data,
      proof_document,
    }: {
      data: TransferToResearcherSchema;
      proof_document: File;
    }): Promise<CustomResponse<unknown>> => {
      const formData = new FormData();

      formData.append("reason", data.reason);
      formData.append("terms_accepted", String(data.terms_accepted));
      formData.append("proof_document", proof_document);
      formData.append("service_instruction", data.service_instruction || "");
      formData.append(
        "service_instruction",
        transferToResearcherInstruction?.id || "",
      );

      const response = await apiPost<unknown, FormData>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_NEW_APPLICATION,
        lang,
        body: formData,
        isFormData: true,
        withAuth: true,
      });

      return response;
    },
    onSuccess: () => {
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["GetMyApplications"] });
      }, 500);
    },
  });
}
