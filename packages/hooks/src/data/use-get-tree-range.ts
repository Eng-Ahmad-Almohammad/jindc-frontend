"use client";

import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ContentResource } from "@workspace/types";

export type TreeRangeParams = {
  from?: number;
  to?: number;
  node_id?: string;
};

export function useGetTreeRange({
  params,
  BASE_BACKEND_API,
  enabled = true,
}: {
  params?: TreeRangeParams;
  BASE_BACKEND_API: string;
  enabled?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<ContentResource[] | ContentResource>>({
    queryKey: ["GetTreeRange", params, lang],
    queryFn: async () => {
      const response = await apiGet<ContentResource[] | ContentResource>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_TREE_RANGE,
        lang,
        params: {
          ...(!!params?.from && { from: params.from.toString() }),
          ...(!!params?.to && { to: params.to.toString() }),
          ...(!!params?.node_id && { node_id: params.node_id }),
        },
      });

      return response;
    },
    enabled,
  });
}

