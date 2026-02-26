"use client";
import { ApplicationsList } from "@/components";
import { SELECTED_TYPE_TO_CONTENT_TYPE } from "@/constants";
import {
  type ApplicationTypeKey,
  ApplicationsStatus,
  VALID_TABS,
  VALID_TYPES,
} from "@/enums/applications";
import { useGetPool } from "@/hooks";
import { getApplicationTypeIcon } from "@/utils";
import { Select, SelectItem, Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useSearchParamsHandler } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import { Bookmark, Inbox } from "lucide-react";
import React, { useMemo } from "react";

export function ApplicationLanding() {
  const { locale } = useI18n();
  const { tabs, applicationType, applicationTypes } = locale.user.applications;
  const { searchParams, replaceQueryString } = useSearchParamsHandler();

  const tabParam = searchParams.get("tab");
  const typeParam = searchParams.get("type");
  const selectedTab: ApplicationsStatus = VALID_TABS.includes(
    tabParam as ApplicationsStatus,
  )
    ? (tabParam as ApplicationsStatus)
    : ApplicationsStatus.AllApplications;
  const selectedType: string =
    typeParam && VALID_TYPES.includes(typeParam as ApplicationTypeKey)
      ? typeParam
      : "all";

  const setSelectedTab = (key: ApplicationsStatus) => {
    replaceQueryString({
      tab: key,
      type: selectedType === "all" ? undefined : selectedType,
    });
  };
  const setSelectedType = (key: string) => {
    replaceQueryString({
      tab: selectedTab,
      type: key === "all" ? undefined : key,
    });
  };

  const variant =
    selectedTab === ApplicationsStatus.Picked ? "assigned" : "review-pool";
  const content_type = SELECTED_TYPE_TO_CONTENT_TYPE[selectedType];

  const { data: reviewPoolData, isPending: isReviewPoolPending } = useGetPool({
    variant: "review-pool",
    content_type,
  });
  const { data: assignedPoolData, isPending: isAssignedPending } = useGetPool({
    variant: "assigned",
    content_type,
  });

  const submittedCount =
    reviewPoolData?.count ?? reviewPoolData?.data?.results?.length ?? 0;
  const pickedCount =
    assignedPoolData?.count ?? assignedPoolData?.data?.results?.length ?? 0;

  const poolItems = useMemo(() => {
    const data =
      selectedTab === ApplicationsStatus.Picked
        ? assignedPoolData
        : reviewPoolData;
    return data?.data?.results ?? [];
  }, [selectedTab, assignedPoolData, reviewPoolData]);

  const isPending =
    selectedTab === ApplicationsStatus.Picked
      ? isAssignedPending
      : isReviewPoolPending;

  const applicationTypesFilter = useMemo(
    () => [
      { lable: applicationTypes.all, value: "all" },
      { lable: applicationTypes.kpis, value: "kpi" },
      { lable: applicationTypes.dashboards, value: "dashboard" },
      { lable: applicationTypes.topics, value: "topic" },
      { lable: applicationTypes.sections, value: "section" },
      { lable: applicationTypes.folders, value: "folder" },
      { lable: applicationTypes.datasets, value: "dataset" },
      { lable: applicationTypes.kpiwithtrends, value: "kpiwithtrends" },
    ],
    [applicationTypes],
  );

  const crumbs = [
    {
      route: UserRoutes.HOME_PAGE,
      title: locale.common.global.breadcrumbs.home,
    },
    {
      route: UserRoutes.APPLICATIONS_PAGE,
      title: locale.user.applications.title,
    },
  ];

  return (
    <div className="p-10">
      <BreadcrumbsComponent crumbs={crumbs} />
      <div className="flex  flex-wrap items-center my-3 p-3 rounded-2xl justify-between gap-2">
        <Tabs
          className=""
          color="primary"
          variant="underlined"
          selectedKey={selectedTab}
          onSelectionChange={(key) => setSelectedTab(key as ApplicationsStatus)}
        >
          <Tab
            key={ApplicationsStatus.AllApplications}
            title={
              <span className="text-primary flex items-center gap-2">
                <Inbox className="size-4" />
                {tabs.submittedApplications}
                <span className="min-w-5 rounded-full bg-default-200 px-1.5 py-0.5 text-center text-xs font-medium tabular-nums text-default-600">
                  {submittedCount}
                </span>
              </span>
            }
          />
          <Tab
            key={ApplicationsStatus.Picked}
            title={
              <span className="text-primary flex items-center gap-2">
                <Bookmark className="size-4" />
                {tabs.pickApplications}
                <span className="min-w-5 rounded-full bg-default-200 px-1.5 py-0.5 text-center text-xs font-medium tabular-nums text-default-600">
                  {pickedCount}
                </span>
              </span>
            }
          />
        </Tabs>

        <Select
          aria-label={applicationType}
          className="my-3 max-w-xs"
          classNames={{
            trigger:
              "rounded-2xl border border-default-200 bg-white dark:bg-gray-900",
          }}
          selectedKeys={[selectedType]}
          onSelectionChange={(keys) => {
            const key = [...keys][0];
            if (key != null) setSelectedType(String(key));
          }}
          startContent={getApplicationTypeIcon(selectedType)}
          label={applicationType}
          labelPlacement="outside"
        >
          {applicationTypesFilter?.map((type) => (
            <SelectItem
              key={type.value}
              startContent={getApplicationTypeIcon(type.value)}
              textValue={type.lable}
            >
              {type.lable}
            </SelectItem>
          ))}
        </Select>
      </div>

      <ApplicationsList
        poolItems={poolItems}
        variant={variant}
        isPending={isPending}
      />
    </div>
  );
}
