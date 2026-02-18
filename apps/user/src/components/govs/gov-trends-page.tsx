"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
import { UnauthorizedAlert } from "@workspace/ui";
import React, { useMemo } from "react";

export function GovTrendsPage() {
  const { permissionsMatrix } = useAuthStore();

  const canReadKpiWithTrends = useMemo(
    () =>
      isAuthorized({
        permissions: ["kpi.kpiwithtrends.read_kpiwithtrends"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  if (!canReadKpiWithTrends) {
    return <UnauthorizedAlert />;
  }

  return <div className="flex flex-col gap-4">GovTrendsPage</div>;
}
