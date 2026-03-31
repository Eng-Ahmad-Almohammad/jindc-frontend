 "use client";

import { format } from "date-fns";
import { useMutation } from "@tanstack/react-query";
import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export type ExportFeedbackToExcelFilters = {
  status?: "open" | "closed";
  category?: string;
  search?: string;
  created_after?: string; // ISO 8601
  created_before?: string; // ISO 8601
};

/**
 * Triggers download of feedback CSV (Excel-compatible) using the backend export endpoint.
 */
export function useExportFeedbackToExcel() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async (filters: ExportFeedbackToExcelFilters = {}) => {
      if (typeof window === "undefined") return false;

      const params: Record<string, string> = {};

      if (filters.status) params.status = filters.status;
      if (filters.category) params.category = filters.category;
      if (filters.search) params.search = filters.search;
      if (filters.created_after) params.created_after = filters.created_after;
      if (filters.created_before)
        params.created_before = filters.created_before;

      const response = await apiGet<string>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.EXPORT_FEEDBACK_CSV,
        lang,
        params,
        responseType: "text",
      });

      if (!response.success || !response.data) return false;

      const csvText = response.data;
      const csvWithBom = csvText.startsWith("\uFEFF")
        ? csvText
        : `\uFEFF${csvText}`;

      const blob = new Blob([csvWithBom], {
        type: "text/csv;charset=utf-8",
      });

      const url = URL.createObjectURL(blob);
      const filename = `feedback_export_${format(
        new Date(),
        "yyyyMMdd_HHmmss",
      )}.csv`;

      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      return true;
    },
  });
}

