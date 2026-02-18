"use client";
import { ApplicationsList } from "@/components";
import { useGetPool } from "@/hooks";
import { Select, SelectItem, Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useSearchParamsHandler } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import {
  BookOpen,
  Bookmark,
  ChartLine,
  Folder,
  Inbox,
  LayoutDashboard,
} from "lucide-react";
import React, { useMemo } from "react";

enum ApplicationsStatus {
  AllApplications = "allApplications",
  Picked = "picked",
}

const TAB_ICON_CLASS = "h-4 w-4";

function getTabIcon(typeValue: string) {
  switch (typeValue) {
    case "kpis":
      return <ChartLine className={TAB_ICON_CLASS} />;
    case "dashboards":
      return <LayoutDashboard className={TAB_ICON_CLASS} />;
    case "topics":
      return <BookOpen className={TAB_ICON_CLASS} />;
    case "sections":
      return <Folder className={TAB_ICON_CLASS} />;
    default:
      return <ChartLine className={TAB_ICON_CLASS} />;
  }
}

/** Map UI type filter value to API content_type (for useGetPool). */
const selectedTypeToContentType: Record<
  string,
  "kpi" | "dashboard" | "topic" | "section" | undefined
> = {
  all: undefined,
  kpis: "kpi",
  dashboards: "dashboard",
  topics: "topic",
  sections: "section",
};

const VALID_TABS: ApplicationsStatus[] = [
  ApplicationsStatus.AllApplications,
  ApplicationsStatus.Picked,
];
const VALID_TYPES = [
  "all",
  "kpis",
  "dashboards",
  "topics",
  "sections",
] as const;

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
    typeParam && VALID_TYPES.includes(typeParam as (typeof VALID_TYPES)[number])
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
  const content_type = selectedTypeToContentType[selectedType];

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
  }, [
    selectedTab,
    assignedPoolData?.data?.results,
    reviewPoolData?.data?.results,
  ]);

  const isPending =
    selectedTab === ApplicationsStatus.Picked
      ? isAssignedPending
      : isReviewPoolPending;

  const applicationTypesFilter = useMemo(
    () => [
      { lable: applicationTypes.all, value: "all" },
      { lable: applicationTypes.kpis, value: "kpis" },
      { lable: applicationTypes.dashboards, value: "dashboards" },
      { lable: applicationTypes.topics, value: "topics" },
      { lable: applicationTypes.sections, value: "sections" },
      { lable: applicationTypes.folders, value: "folders" },
      { lable: applicationTypes.datasets, value: "datasets" },
    ],
    [applicationTypes, assignedPoolData, reviewPoolData],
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
    <div>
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
          startContent={getTabIcon(selectedType)}
          label={applicationType}
          labelPlacement="outside"
        >
          {applicationTypesFilter.map((type) => (
            <SelectItem
              key={type.value}
              startContent={getTabIcon(type.value)}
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
