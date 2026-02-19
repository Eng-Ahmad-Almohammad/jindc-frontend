"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
import { UnauthorizedAlert } from "@workspace/ui";
import React, { useMemo } from "react";

export function KingdomKpisPage() {
  const { permissionsMatrix } = useAuthStore();

  const { canReadKpi } = useMemo(
    () => ({
      canReadKpi: isAuthorized({
        permissions: ["kpi.kpi.read_kpi"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  if (!canReadKpi) {
    return <UnauthorizedAlert />;
  }

  return <div className="flex flex-col gap-4"></div>;
}
