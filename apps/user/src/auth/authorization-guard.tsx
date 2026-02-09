"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
import { PermissionCode } from "@workspace/types";
import React, { useMemo } from "react";

export function AuthorizationGuard({
  children,
  permissions,
  operation = "and",
}: {
  children: React.ReactNode;
  permissions: PermissionCode[];
  operation?: "and" | "or";
}) {
  const { permissionsMatrix } = useAuthStore();

  const isAuthorizedResult = useMemo(
    () => isAuthorized({ permissions, permissionsMatrix, operation }),
    [permissions, permissionsMatrix, operation],
  );

  if (!isAuthorizedResult) {
    return null;
  }

  return <>{children}</>;
}
