"use client";

import { Skeleton, Spinner } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { useEmbedDashboardHelper } from "@workspace/ui";
import { AlertCircle } from "lucide-react";
import React from "react";

interface EmbedDashboardProps {
  dashboardId: string;
  height?: string;
  BASE_BACKEND_API: string;
}

export function EmbedDashboard({
  dashboardId,
  height = "600px",
  BASE_BACKEND_API,
}: EmbedDashboardProps) {
  const { locale } = useI18n();
  const { empty } = locale.common.global;
  const { loadingDashboard, dashboardLoadError } = locale.web.section;

  const {
    isEmbedding,
    isDashboardReady,
    embedError,
    tokenLoading,
    tokenError,
    tokenData,
    finalContainerId,
  } = useEmbedDashboardHelper({ dashboardId, BASE_BACKEND_API });

  if (tokenLoading) {
    return (
      <div className="w-full bg-gray-4 rounded-2xl p-6 z-50 dark:bg-transparent">
        <Skeleton className="w-full" style={{ height }} />
      </div>
    );
  }

  if (tokenError) {
    return (
      <div className="w-full bg-gray-4 rounded-2xl p-6 z-50 dark:bg-transparent">
        <div className="flex items-center gap-2 text-red-600">
          <AlertCircle className="h-5 w-5" />
          <p className="text-sm">{dashboardLoadError}</p>
        </div>
      </div>
    );
  }

  if (!tokenData?.data?.dashboard_id) {
    return (
      <p className="mx-auto my-5 text-gray-500 w-full text-center">
        {empty.dashboards}
      </p>
    );
  }

  return (
    <div className="w-full bg-gray-4 rounded-2xl p-6 z-50 dark:bg-transparent">
      <div className="relative" style={{ minHeight: height }}>
        {embedError && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-4 z-10 rounded-lg dark:bg-transparent">
            <div className="text-center p-4">
              <AlertCircle className="mx-auto h-8 w-8 text-red-500 mb-2" />
              <p className="text-red-700 text-sm">{embedError}</p>
            </div>
          </div>
        )}

        <div
          id={finalContainerId}
          className="w-full"
          style={{
            width: "100%",
          }}
        />

        {(isEmbedding || !isDashboardReady) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-4 z-10 rounded-lg dark:bg-transparent">
            <Spinner color="primary" size="lg" className="mb-3" />
            <p className="text-gray-600 text-sm">{loadingDashboard}</p>
          </div>
        )}
      </div>
    </div>
  );
}
