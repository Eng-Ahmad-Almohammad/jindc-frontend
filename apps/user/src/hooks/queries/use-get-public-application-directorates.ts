"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import type { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import type { Directorate } from "@workspace/types";

type PublicApplicationDirectoratesResponse = {
  success: boolean;
  data: Array<Pick<Directorate, "id" | "name_ar" | "name_en">>;
};

export function useGetPublicApplicationDirectorates() {
  return useQuery<CustomResponse<PublicApplicationDirectoratesResponse>>({
    queryKey: ["GetPublicApplicationDirectorates"],
    queryFn: async () => {
      return apiGet<PublicApplicationDirectoratesResponse>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_PUBLIC_APPLICATION_DIRECTORATES,
        lang: "en",
      });
    },
  });
}

