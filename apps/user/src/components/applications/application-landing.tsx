"use client";
import { ApplicationsList } from "@/components";
import {
  SELECTED_TYPE_TO_CONTENT_TYPE,
  matchesApplicationContentTypeFilter,
} from "@/constants";
import {
  type ApplicationTypeKey,
  ApplicationsStatus,
  VALID_TABS,
  VALID_TYPES,
} from "@/enums";
import { useGetPool, useGetWorkflowInstances } from "@/hooks";
import { getApplicationTypeIcon } from "@/utils";
import { Select, SelectItem, Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useSearchParamsHandler } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import { Bookmark, CircleCheck, HelpCircle, Inbox } from "lucide-react";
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

  const content_type = SELECTED_TYPE_TO_CONTENT_TYPE[selectedType];

  const { data: reviewPoolData, isPending: isReviewPoolPending } = useGetPool({
    variant: "review-pool",
    content_type,
    enabled: selectedTab === ApplicationsStatus.AllApplications,
  });

  const { data: assignedPoolData, isPending: isAssignedPending } = useGetPool({
    variant: "assigned",
    content_type,
    enabled: selectedTab === ApplicationsStatus.AllApplications,
  });

  const { data: inquiriesData, isPending: isInquiriesPending } =
    useGetWorkflowInstances({ application_state: "open" });

  const { data: completedData, isPending: isCompletedPending } =
    useGetWorkflowInstances({ application_state: "closed" });

  const submittedCount =
    reviewPoolData?.count ?? reviewPoolData?.data?.results?.length ?? 0;
  const pickedCount =
    assignedPoolData?.count ?? assignedPoolData?.data?.results?.length ?? 0;
  const inquiriesCount =
    inquiriesData?.count ?? inquiriesData?.data?.results?.length ?? 0;
  const completedCount =
    completedData?.count ?? completedData?.data?.results?.length ?? 0;

  const poolItemsRaw = useMemo(() => {
    if (selectedTab === ApplicationsStatus.Inquiries) {
      return inquiriesData?.data?.results ?? [];
    }
    if (selectedTab === ApplicationsStatus.Completed) {
      return completedData?.data?.results ?? [];
    }
    const data =
      selectedTab === ApplicationsStatus.Picked
        ? assignedPoolData
        : reviewPoolData;
    return data?.data?.results ?? [];
  }, [
    selectedTab,
    assignedPoolData,
    reviewPoolData,
    inquiriesData,
    completedData,
  ]);

  const poolItems = useMemo(() => {
    if (selectedType === "all") return poolItemsRaw;
    return poolItemsRaw.filter((item) =>
      matchesApplicationContentTypeFilter(
        item.content_type_display,
        selectedType,
      ),
    );
  }, [poolItemsRaw, selectedType]);

  const variant = useMemo(() => {
    if (selectedTab === ApplicationsStatus.Inquiries) return "inquiries";
    if (selectedTab === ApplicationsStatus.Completed) return "completed";
    return selectedTab === ApplicationsStatus.Picked
      ? "assigned"
      : "review-pool";
  }, [selectedTab]);

  const isPending =
    selectedTab === ApplicationsStatus.Inquiries
      ? isInquiriesPending
      : selectedTab === ApplicationsStatus.Completed
        ? isCompletedPending
        : selectedTab === ApplicationsStatus.Picked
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
      {
        lable: applicationTypes.researcherapplication,
        value: "researcher_application",
      },
      {
        lable: applicationTypes.requestdataapplication,
        value: "request_data_application",
      },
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

  const tabsList = useMemo(() => {
    return [
      {
        key: ApplicationsStatus.AllApplications,
        title: tabs.submittedApplications,
        icon: <Inbox className="size-4" />,
        count: submittedCount,
      },
      {
        key: ApplicationsStatus.Picked,
        title: tabs.pickApplications,
        icon: <Bookmark className="size-4" />,
        count: pickedCount,
      },
      {
        key: ApplicationsStatus.Completed,
        title: tabs.completedApplications,
        icon: <CircleCheck className="size-4" />,
        count: completedCount,
      },
      {
        key: ApplicationsStatus.Inquiries,
        title: tabs.inquiries,
        icon: <HelpCircle className="size-4" />,
        count: inquiriesCount,
      },
    ];
  }, [tabs, submittedCount, pickedCount, inquiriesCount, completedCount]);

  return (
    <div className="p-10">
      <BreadcrumbsComponent crumbs={crumbs} />

      <div className="flex  flex-wrap items-center my-3 p-3 rounded-2xl justify-between gap-2">
        <Tabs
          color="primary"
          variant="underlined"
          selectedKey={selectedTab}
          onSelectionChange={(key) => setSelectedTab(key as ApplicationsStatus)}
        >
          {tabsList?.map((tab) => (
            <Tab
              key={tab.key}
              title={
                <span className="text-primary flex items-center gap-2">
                  {tab.icon}
                  {tab.title}
                  <span className="min-w-5 rounded-full bg-default-200 px-1.5 py-0.5 text-center text-xs font-medium tabular-nums text-default-600">
                    {tab.count}
                  </span>
                </span>
              }
            />
          ))}
        </Tabs>

        <Select
          aria-label={applicationType}
          className="my-3 max-w-xs"
          classNames={{
            trigger: "rounded-2xl border border-default-200 ",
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
