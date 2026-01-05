"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Dataset, Folder, Section, Topic } from "@workspace/types";

export type TreeRangeParams = {
  from?: number;
  to?: number;
  node_id?: string;
};

export type ContentNode = Topic | Section | Folder | Dataset;

export function useGetTreeRange(params?: TreeRangeParams) {
  const { lang } = useI18n();

  // Build query params object, filtering out undefined values
  const queryParams: Record<string, string> = {};
  if (params?.from !== undefined) {
    queryParams.from = params.from.toString();
  }
  if (params?.to !== undefined) {
    queryParams.to = params.to.toString();
  }
  if (params?.node_id) {
    queryParams.node_id = params.node_id;
  }

  return useQuery<ContentNode[] | ContentNode | null>({
    queryKey: ["GetTreeRange", params, lang],
    queryFn: async () => {
      const response = await apiGet<
        CustomResponse<ContentNode[] | ContentNode>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_TREE_RANGE,
        lang,
        params: Object.keys(queryParams).length > 0 ? queryParams : undefined,
      });

      if (response.success && response.data) {
        return response.data as ContentNode[] | ContentNode;
      }

      return null;
    },
  });
}
