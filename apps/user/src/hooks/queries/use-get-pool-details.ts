"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ReviewPoolDetail } from "@workspace/types";

export type PoolDetailsVariant =
  | "review-pool"
  | "assigned"
  | "inquiries"
  | "completed";

export function useGetPoolDetails({
  id,
  variant = "review-pool",
  enabled = true,
}: {
  id: string;
  variant?: Exclude<PoolDetailsVariant, "inquiries" | "completed">;
  enabled?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<ReviewPoolDetail>>({
    queryKey: ["GetPoolDetails", id, variant],
    enabled: Boolean(id) && enabled,
    queryFn: async () => {
      const response = await apiGet<ReviewPoolDetail>({
        baseUrl: BASE_BACKEND_API,
        endpoint:
          variant === "assigned"
            ? BackendEndpoints.GET_ASSIGNED_DETAILS
            : BackendEndpoints.GET_REVIEW_POOL_DETAILS,
        lang,
        endpointReplacements: { INSTANCE_ID: id },
      });

      return response;
    },
  });
}
