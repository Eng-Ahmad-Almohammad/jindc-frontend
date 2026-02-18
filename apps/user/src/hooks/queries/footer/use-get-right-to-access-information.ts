"use client";

import { apiGet } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { RightToAccessInformation } from "@workspace/types";

export function useGetRightToAccessInformation({
  BASE_BACKEND_API,
  isPublic = false,
}: {
  BASE_BACKEND_API: string;
  isPublic?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<RightToAccessInformation[]>>({
    queryKey: ["GetRightToAccessInformation"],
    queryFn: async () => {
      const response = await apiGet<RightToAccessInformation[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: isPublic
          ? BackendEndpoints.GET_PUBLIC_RIGHT_TO_ACCESS_INFORMATION
          : BackendEndpoints.GET_RIGHT_TO_ACCESS_INFORMATION,
        lang,
      });

      return response;
    },
  });
}
