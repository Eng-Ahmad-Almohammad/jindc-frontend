"use client";

import { isAuthorized } from "@/auth";
import { DashboardCard } from "@/components";
import { useSectionContext } from "@/components";
import { useGetDashboards } from "@/hooks";
import { useAuthStore, useDashboardStore } from "@/stores";
import { Button, Skeleton } from "@heroui/react";
import { UserRoutes, paginationLimit } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { FeatureBlockedMessage, UnauthorizedAlert } from "@workspace/ui";
import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function SectionDashboardsTab({ sectionId }: { sectionId: string }) {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const pathname = usePathname();
  const { push } = useCustomRouter();

  const { isPending, isRefetching, data } = useGetDashboards({
    entityId: sectionId,
    type: "all",
  });

  const {
    clearDashboardDraft,
    appendToDashboardDraft,
    setHref,
    setIsSafeToNavigate,
  } = useDashboardStore();

  const { canReadDashboard, canWriteDashboard } = useMemo(
    () => ({
      canReadDashboard: isAuthorized({
        permissions: ["superset_integration.dashboard.read_dashboard"],
        permissionsMatrix,
      }),
      canWriteDashboard: isAuthorized({
        permissions: ["superset_integration.dashboard.write_dashboard"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  const section = useSectionContext();
  const { empty } = locale.common.global;
  const { addNewDashboard } = locale.user.dashboards;
  const { disabledReasons } = locale.user.topics;
  const isSectionUnpublished =
    !section?.status || section?.status !== "completed";

  const handleAddNewDashboard = () => {
    const hrefToNavigate = pathname?.slice(3);

    clearDashboardDraft();
    appendToDashboardDraft({
      entity_id: sectionId,
      section_name_en: section?.name_en,
      section_name_ar: section?.name_ar,
    });
    setHref(hrefToNavigate);
    setIsSafeToNavigate(false);

    push({ href: UserRoutes.DASHBOARDS_CREATE_PAGE_STEP_1 });
  };

  if (!canReadDashboard && !canWriteDashboard) return <UnauthorizedAlert />;

  return (
    <section className="flex flex-col gap-4">
      {!isSectionUnpublished && canWriteDashboard && (
        <Button
          size="sm"
          startContent={<Plus />}
          color="primary"
          className="ms-auto"
          onPress={handleAddNewDashboard}
        >
          {addNewDashboard.addNewDashboard}
        </Button>
      )}

      {isSectionUnpublished && (
        <FeatureBlockedMessage
          feature={disabledReasons.cannotCreateDashboardUnpublishedSection}
          onlyProvidedMessage
        />
      )}

      <menu className="grid gap-4 p-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {(isPending || isRefetching) && (
          <>
            {Array.from({ length: paginationLimit.dashboards }).map(
              (_, index) => (
                <Skeleton key={index} className="min-h-32 rounded-lg" />
              ),
            )}
          </>
        )}

        {data?.data?.results?.length === 0 && (
          <p className="col-span-full mx-auto my-10">{empty?.dashboards}</p>
        )}

        {data?.data?.results?.map((dashboard) => (
          <DashboardCard key={dashboard?.id} dashboard={dashboard} />
        ))}
      </menu>
    </section>
  );
}
