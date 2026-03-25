"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Workflow } from "@workspace/types";

export function useGetWorkflowDetails({ workflowId }: { workflowId: string }) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Workflow>>({
    queryKey: ["GetWorkflowDetails", workflowId],
    queryFn: async () => {
      const response = await apiGet<Workflow>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_WORKFLOW_DETAILS,
        lang,
        endpointReplacements: { WORKFLOW_ID: workflowId },
      });

      return response;
    },
    enabled: Boolean(workflowId),
  });
}
