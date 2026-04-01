"use client";

import { isAuthorized } from "@/auth";
import { useExportWorkflowStepDeadlineConfigCsv } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Button, Tab, Tabs, addToast } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import { usePathname } from "next/navigation";
import React, { Key, useMemo } from "react";

function triggerCsvDownload({
  base64,
  filename,
}: {
  base64: string;
  filename: string;
}) {
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const blob = new Blob([bytes], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function ServicesSettingsHero() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { isSmallDevice } = useWindowSize();
  const pathname = usePathname();
  const { permissionsMatrix } = useAuthStore();

  const { title, breadcrumbs, tabs } = locale.user.servicesSettings;
  const { home } = locale.common.global.breadcrumbs;

  const canReadWorkflowInstances = useMemo(
    () =>
      isAuthorized({
        permissions: ["workflow.workflowinstance.read_workflowinstance"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const tabItems = useMemo(
    () =>
      [
        {
          route: UserRoutes.SERVICES_SETTINGS_DEFAULT_TIMES_PAGE,
          title: tabs.defaultTimes,
        },
        canReadWorkflowInstances
          ? {
              route: UserRoutes.SERVICES_SETTINGS_REOPEN_APPLICATIONS_PAGE,
              title: tabs.reopenApplications,
            }
          : null,
      ].filter(Boolean) as { route: string; title: string }[],
    [tabs, canReadWorkflowInstances],
  );

  const crumbs = useMemo(
    () => [
      { route: UserRoutes.HOME_PAGE, title: home },
      {
        route: UserRoutes.SERVICES_SETTINGS_DEFAULT_TIMES_PAGE,
        title: breadcrumbs.servicesSettings,
      },
    ],
    [breadcrumbs, home],
  );

  const selectedKey = useMemo(() => {
    if (
      canReadWorkflowInstances &&
      pathname?.includes(UserRoutes.SERVICES_SETTINGS_REOPEN_APPLICATIONS_PAGE)
    )
      return UserRoutes.SERVICES_SETTINGS_REOPEN_APPLICATIONS_PAGE;

    return UserRoutes.SERVICES_SETTINGS_DEFAULT_TIMES_PAGE;
  }, [pathname, canReadWorkflowInstances]);

  const handleSelectionChange = (key: Key) => {
    push({ href: key as string });
  };

  const { buttons } = locale.common.global;

  const { mutateAsync: exportCsv, isPending: isExporting } =
    useExportWorkflowStepDeadlineConfigCsv();

  const canExportWorkflowStepDeadlineConfig = useMemo(
    () =>
      isAuthorized({
        permissions: [
          "workflow.workflowstepdeadlineconfig.export_workflowstepdeadlineconfig",
        ],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const onExportCsv = async () => {
    try {
      const result = await exportCsv();

      if (result.success) {
        triggerCsvDownload({
          base64: result.data,
          filename: result.filename,
        });
        addToast({
          title: locale.toasts.SUCCEEDED,
          color: "success",
        });
      } else {
        addToast({
          title: result.message,
          color: "danger",
        });
      }
    } catch {
      addToast({
        title: locale.toasts.ERROR_OCCURRED,
        color: "danger",
      });
    }
  };

  return (
    <section className="flex flex-col gap-4">
      <BreadcrumbsComponent crumbs={crumbs} />

      <HeroCard
        endContent={
          canExportWorkflowStepDeadlineConfig ? (
            <div className="flex w-full justify-end">
              <Button
                size="sm"
                color="primary"
                variant="flat"
                isLoading={isExporting}
                onPress={onExportCsv}
              >
                {buttons.exportCsv}
              </Button>
            </div>
          ) : undefined
        }
      >
        <h1 className="text-xl font-bold text-brand-steel">{title}</h1>
      </HeroCard>

      <Tabs
        color="primary"
        variant="underlined"
        className="my-3"
        isVertical={isSmallDevice}
        selectedKey={selectedKey}
        onSelectionChange={handleSelectionChange}
      >
        {tabItems?.map(({ route, title }) => (
          <Tab key={route} title={title} className="font-bold" />
        ))}
      </Tabs>
    </section>
  );
}
