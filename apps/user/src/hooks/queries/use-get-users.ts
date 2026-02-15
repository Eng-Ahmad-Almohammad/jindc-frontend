"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { User } from "@workspace/types";
import { useSearchParams } from "next/navigation";

export function useGetUsers() {
  const { lang } = useI18n();
  const searchParams = useSearchParams();
  const search = searchParams.get("search");

  return useQuery<CustomPaginatedResponse<User>>({
    queryKey: ["GetUsers", search],
    queryFn: async () => {
      const response = await apiGetPaginated<User>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_USERS,
        lang,
        params: {
          limit: paginationLimit.users,
          offset: 0,
          ...(search ? { search } : {}),
        },
      });

      return response;
    },
  });
}
