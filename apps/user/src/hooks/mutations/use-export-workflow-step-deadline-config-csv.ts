"use client";

import { exportWorkflowStepDeadlineConfigCsv } from "@/actions";
import { useMutation } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";

/** Triggers CSV export of workflow step deadline config via the backend export endpoint. */
export function useExportWorkflowStepDeadlineConfigCsv() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async () => exportWorkflowStepDeadlineConfigCsv({ lang }),
  });
}
