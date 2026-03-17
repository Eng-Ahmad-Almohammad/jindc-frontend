"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import type { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import type { Directorate } from "@workspace/types";

type PublicApplicationDepartment = {
  id: string;
  directorate: Pick<Directorate, "id" | "name_ar" | "name_en">;
  name_ar: string;
  name_en: string;
};

type PublicApplicationDepartmentsResponse = {
  success: boolean;
  data: PublicApplicationDepartment[];
};

export function useGetPublicApplicationDepartments(directorate?: string) {
  return useQuery<CustomResponse<PublicApplicationDepartmentsResponse>>({
    queryKey: ["GetPublicApplicationDepartments", directorate ?? null],
    queryFn: async () => {
      return apiGet<PublicApplicationDepartmentsResponse>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_PUBLIC_APPLICATION_DEPARTMENTS,
        lang: "en",
        params: directorate ? { directorate } : undefined,
      });
    },
  });
}
