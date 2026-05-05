"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { CreateDashboardSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useCreateDashboard() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: Partial<CreateDashboardSchema> }) => {
      const body: Partial<CreateDashboardSchema> & {
        shared_with_users?: string[];
        providers?: Array<{
          provider: "flourish";
          language: "en" | "ar";
          embed_type: "script";
          embed_payload: {
            html: string;
          };
        }>;
      } = { ...data };

      const floreshEn = data.floresh_empeded_url_en?.trim();
      const floreshAr = data.floresh_empeded_url_ar?.trim();

      if (data.dashboard_tool === "floresh" && floreshEn && floreshAr) {
        body.shared_with_users = [];
        body.providers = [
          {
            provider: "flourish",
            language: "en",
            embed_type: "script",
            embed_payload: {
              html: floreshEn,
            },
          },
          {
            provider: "flourish",
            language: "ar",
            embed_type: "script",
            embed_payload: {
              html: floreshAr,
            },
          },
        ];
      }
      const response = await apiPost<
        CustomResponse<CreateDashboardSchema>,
        typeof body
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_DASHBOARD,
        lang,
        body,
      });

      return response;
    },
  });
}
