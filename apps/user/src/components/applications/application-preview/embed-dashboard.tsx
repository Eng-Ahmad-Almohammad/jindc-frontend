"use client";

import { useEmbedDashboardHelper } from "@/hooks";
import { Skeleton, Spinner } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { AlertCircle } from "lucide-react";
import React from "react";

interface EmbedDashboardProps {
  dashboardId: string;
  height?: string;
}

/** Embeds a Superset dashboard matching the web app's public viewer display. */
export function EmbedDashboard({
  dashboardId,
  height = "600px",
}: EmbedDashboardProps) {
  const { locale } = useI18n();
  const { empty } = locale.common.global;
  const loadingDashboard =
    (locale as { web?: { section?: { loadingDashboard?: string } } }).web
      ?.section?.loadingDashboard ?? "Loading dashboard...";

  const {
    isEmbedding,
    isDashboardReady,
    embedError,
    tokenLoading,
    tokenError,
    tokenData,
    finalContainerId,
  } = useEmbedDashboardHelper({ dashboardId });

  if (tokenLoading) {
    return (
      <div className="w-full bg-white rounded-2xl p-6 z-50">
        <Skeleton className="w-full" style={{ height }} />
      </div>
    );
  }

  if (tokenError) {
    return (
      <div className="w-full bg-white rounded-2xl p-6 z-50">
        <div className="flex items-center gap-2 text-red-600">
          <AlertCircle className="h-5 w-5" />
          <p className="text-sm">
            Unable to load this dashboard. Please try refreshing the page.
          </p>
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
    <div className="w-full bg-white rounded-2xl p-6 z-50">
      <div className="relative" style={{ minHeight: height }}>
        {embedError && (
          <div className="absolute inset-0 flex items-center justify-center bg-white z-10 rounded-lg">
            <div className="text-center p-4">
              <AlertCircle className="mx-auto h-8 w-8 text-red-500 mb-2" />
              <p className="text-red-700 text-sm">{embedError}</p>
            </div>
          </div>
        )}

        <div
          id={finalContainerId}
          className="w-full min-h-[600px]"
          style={{
            width: "100%",
            minHeight: height,
          }}
        />

        {(isEmbedding || !isDashboardReady) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-10 rounded-lg">
            <Spinner color="primary" size="lg" className="mb-3" />
            <p className="text-gray-600 text-sm">{loadingDashboard}</p>
          </div>
        )}
      </div>
    </div>
  );
}
