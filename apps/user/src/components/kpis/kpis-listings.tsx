"use client";

import { isAuthorized } from "@/auth";
import { KPICard, UpdateKpiModal } from "@/components";
import { useDeleteKPI, useGetKPIs } from "@/hooks";
import { useAuthStore, useKPIsStore } from "@/stores";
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

export function KPIsListings({
  pageSize = paginationLimit?.kpis,
  entityId,
  isDetailsKpi = false,
  place = "main",
  workflow_status,
}: {
  pageSize?: number;
  entityId?: string;
  isDetailsKpi?: boolean;
  place?: "main" | "gov" | "topic" | "section";
  workflow_status?: WorkflowFilterStatus;
}) {
  const { locale } = useI18n();
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();
  const { permissionsMatrix } = useAuthStore();

  const { selectedKpi, isDeleteModalOpen, setIsDeleteModalOpen } =
    useKPIsStore();

  const { isPending, isRefetching, data } = useGetKPIs({
    page,
    pageSize,
    entityId,
    isDetailsKpi,
    place,
    workflow_status,
  });

  const { mutateAsync: deleteKPI, isPending: isDeleting } = useDeleteKPI();

  const { empty } = locale.common.global;
  const { deleteKPI: deleteKPILocale } = locale.user.kpis;

  const isEmpty = data?.data?.results?.length === 0;

  const { canReadKPI, canWriteKPI } = useMemo(
    () => ({
      canReadKPI: isAuthorized({
        permissions: ["kpi.kpi.read_kpi"],
        permissionsMatrix,
      }),
      canWriteKPI: isAuthorized({
        permissions: ["kpi.kpi.write_kpi"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  const handleDelete = async () => {
    const response = await deleteKPI({
      kpiId: selectedKpi?.id || "",
      isDetailsKpi,
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setIsDeleteModalOpen(false);

      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetKPIs"],
        });
      }, 500);
    }
  };

  if (!canReadKPI && !canWriteKPI) return <UnauthorizedAlert />;

  return (
    <menu className="grid gap-4 p-5 md:grid-cols-3 lg:grid-cols-4">
      {(isPending || isRefetching) && (
        <>
          {Array.from({ length: paginationLimit.datasets }).map((_, index) => (
            <Skeleton key={index} className="min-h-32 rounded-lg" />
          ))}
        </>
      )}

      {!isPending && isEmpty && (
        <p className="col-span-full mx-auto my-10">{empty?.kpis}</p>
      )}

      {!isPending &&
        !isEmpty &&
        data?.data?.results?.map((kpi) => (
          <KPICard key={kpi?.id} kpi={kpi} isDetailsKpi={isDetailsKpi} />
        ))}

      <PaginationComponent
        totalRecords={data?.data?.count || 0}
        page={page}
        pageSize={paginationLimit?.kpis}
        setPage={setPage}
      />

      <ConfirmationModal
        title={deleteKPILocale.title}
        content={deleteKPILocale.content}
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

      <UpdateKpiModal isDetailsKpi={isDetailsKpi} />
    </menu>
  );
}
