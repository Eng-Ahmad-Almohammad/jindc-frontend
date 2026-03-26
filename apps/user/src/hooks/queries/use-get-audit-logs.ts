"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { SystemAuditLog } from "@workspace/types";
import { useSearchParams } from "next/navigation";

export function useGetAuditLogs({
  page = 1,
  pageSize = paginationLimit.auditLogs,
  enabled = true,
  search,
}: {
  page?: number;
  pageSize?: number;
  enabled?: boolean;
  search?: string;
} = {}) {
  const { lang } = useI18n();
  const searchParams = useSearchParams();
  const searchParam = search ?? searchParams.get("search") ?? undefined;

  return useQuery<CustomPaginatedSupersetResponse<SystemAuditLog>>({
    queryKey: ["GetAuditLogs", page, pageSize, searchParam],
    enabled,
    queryFn: async () => {
      const response = await apiGetPaginated<SystemAuditLog>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_SYSTEM_AUDIT_LOGS,
        lang,
        params: {
          limit: pageSize,
          offset: (page - 1) * pageSize,
          ...(searchParam ? { search: searchParam } : {}),
        },
      });

      return response as unknown as CustomPaginatedSupersetResponse<SystemAuditLog>;
    },
  });
}
