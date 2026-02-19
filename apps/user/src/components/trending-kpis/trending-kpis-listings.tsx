"use client";

import { isAuthorized } from "@/auth";
import { TrendingKpiCard, UpdateTrendingKpiModal } from "@/components";
import { useDeleteTrendingKPI, useGetTrendingKPIs } from "@/hooks";
import { useAuthStore, useTrendingKPIsStore } from "@/stores";
import { Skeleton, addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { WorkflowFilterStatus } from "@workspace/types";
import {
  ConfirmationModal,
  PaginationComponent,
  UnauthorizedAlert,
} from "@workspace/ui";
import React, { useMemo, useState } from "react";

export function TrendingKPIsListings({
  pageSize = paginationLimit?.kpis,
  place_id,
  topic_id,
  place = "main",
  workflow_status,
}: {
  pageSize?: number;
  place_id?: string;
  topic_id?: string;
  place?: "main" | "gov" | "topic" | "section";
  workflow_status?: WorkflowFilterStatus;
}) {
  const { locale } = useI18n();
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();
  const { permissionsMatrix } = useAuthStore();

  const {
    selectedTrendingKpi,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    setSelectedTrendingKpi,
  } = useTrendingKPIsStore();

  const { isPending, isRefetching, data } = useGetTrendingKPIs({
    page,
    pageSize,
    place,
    place_id,
    topic_id,
    workflow_status,
  });

  const { mutateAsync: deleteTrendingKPI, isPending: isDeleting } =
    useDeleteTrendingKPI();

  const { empty } = locale.common.global;
  const kpiTexts = locale.user.kpis;
  const deleteTrendingKPILocale = kpiTexts.deleteTrendingKPI;

  const isEmpty = data?.data?.results?.length === 0;

  const { canReadTrendingKPI, canWriteTrendingKPI } = useMemo(
    () => ({
      canReadTrendingKPI: isAuthorized({
        permissions: ["kpi.kpiwithtrends.read_kpiwithtrends"],
        permissionsMatrix,
      }),
      canWriteTrendingKPI: isAuthorized({
        permissions: ["kpi.kpiwithtrends.write_kpiwithtrends"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  const handleDelete = async () => {
    const response = await deleteTrendingKPI({
      trendingKpiId: selectedTrendingKpi?.id || "",
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setIsDeleteModalOpen(false);
      setSelectedTrendingKpi(null);
      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetTrendingKPIs"],
        });
      }, 500);
    }
  };

  if (!canReadTrendingKPI && !canWriteTrendingKPI) return <UnauthorizedAlert />;

  return (
    <menu className="grid gap-4 p-5 md:grid-cols-3 lg:grid-cols-4">
      {(isPending || isRefetching) && (
        <>
          {Array.from({ length: paginationLimit.kpis }).map((_, index) => (
            <Skeleton key={index} className="min-h-32 rounded-lg" />
          ))}
        </>
      )}

      {!isPending && isEmpty && (
        <p className="col-span-full mx-auto my-10">{empty.trendingKpis}</p>
      )}

      {!isPending &&
        !isEmpty &&
        data?.data?.results?.map((kpi) => (
          <TrendingKpiCard key={kpi?.id} kpi={kpi} />
        ))}

      <PaginationComponent
        totalRecords={data?.data?.count || 0}
        page={page}
        pageSize={paginationLimit?.kpis}
        setPage={setPage}
      />

      <ConfirmationModal
        title={deleteTrendingKPILocale.title}
        content={deleteTrendingKPILocale.content}
        isOpen={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        confirmBtn={{
          isLoading: isDeleting,
          onPress: handleDelete,
        }}
        declineBtn={{
          isDisabled: isDeleting,
          disabled: isDeleting,
          onPress: () => setIsDeleteModalOpen(false),
        }}
      />

      <UpdateTrendingKpiModal />
    </menu>
  );
}
