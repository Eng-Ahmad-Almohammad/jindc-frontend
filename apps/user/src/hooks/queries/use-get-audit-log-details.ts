"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { SystemAuditLog } from "@workspace/types";

export function useGetAuditLogDetails({
  logId,
  enabled = true,
}: {
  logId: string;
  enabled?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<SystemAuditLog>>({
    queryKey: ["GetAuditLogDetails", logId],
    enabled: Boolean(logId) && enabled,
    queryFn: async () => {
      return apiGet<SystemAuditLog>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_SYSTEM_AUDIT_LOG_DETAIL,
        lang,
        endpointReplacements: { LOG_ID: logId },
      });
    },
  });
}
