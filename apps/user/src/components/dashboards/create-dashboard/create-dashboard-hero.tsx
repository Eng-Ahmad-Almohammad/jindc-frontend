"use client";

import { useCreateDashboard } from "@/hooks";
import { useDashboardStore } from "@/stores";
import { Button, addToast } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useStepsHelper } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, HeroCard, PreviewBox } from "@workspace/ui";
import { ArrowLeft, ArrowRight, XIcon } from "lucide-react";
import React, { Fragment } from "react";

export function CreateDashboardHero() {
  const { locale, isRtl } = useI18n();
  const { push } = useCustomRouter();
  const {
    isSafeToNavigate,
    clearDashboardDraft,
    dashboardDraft,
    setIsSafeToNavigate,
  } = useDashboardStore();
  const { mutateAsync: createDashboard } = useCreateDashboard();

  const { addNewDashboard, hero } = locale.user.dashboards;
  const { home } = locale.common.global.breadcrumbs;
  const { buttons } = locale.common.global;

  const handleCreateDashboard = async () => {
    const response = await createDashboard({ data: dashboardDraft });

    if (response.success) {
      addToast({
        title: response.message,
        color: "success",
      });

      setTimeout(() => {
        clearDashboardDraft();
        push({ href: UserRoutes.DASHBOARDS_UNPUBLISHED_PAGE });
      }, 1000);
    } else {
      addToast({
        title: response.message,
        color: "danger",
      });
    }
  };

  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: home },
    { route: UserRoutes.DASHBOARDS_UNPUBLISHED_PAGE, title: hero?.dashboards },
    {
      route: UserRoutes.DASHBOARDS_CREATE_PAGE_STEP_1,
      title: addNewDashboard.addNewDashboard,
    },
  ];

  const previewBoxes = [
    {
      title: addNewDashboard.selectedDashboard,
      content: dashboardDraft?.superset_dashboard_id,
    },
    {
      title: addNewDashboard.selectedPlace,
      content: dashboardDraft?.entity_id,
    },
    {
      title: addNewDashboard.enteredDashboardName,
      content:
        dashboardDraft?.name_en && dashboardDraft?.name_ar
          ? `${dashboardDraft?.name_en} - ${dashboardDraft?.name_ar}`
          : null,
    },
    {
      title: addNewDashboard.enteredDashboardDescription,
      content:
        dashboardDraft?.description_en && dashboardDraft?.description_ar
          ? `${dashboardDraft?.description_en} - ${dashboardDraft?.description_ar}`
          : dashboardDraft?.description_en ||
            dashboardDraft?.description_ar ||
            null,
    },
  ];

  const { prev, next, isFirstStep, isLastStep } = useStepsHelper({
    isSafeToNavigate,
    setIsSafeToNavigate,
    steps: [
      {
        previousRoute: UserRoutes.DASHBOARDS_UNPUBLISHED_PAGE,
        route: UserRoutes.DASHBOARDS_CREATE_PAGE_STEP_1,
        nextRoute: UserRoutes.DASHBOARDS_CREATE_PAGE_STEP_2,
      },
      {
        previousRoute: UserRoutes.DASHBOARDS_CREATE_PAGE_STEP_1,
        route: UserRoutes.DASHBOARDS_CREATE_PAGE_STEP_2,
        nextRoute: UserRoutes.DASHBOARDS_CREATE_PAGE_STEP_3,
      },
      {
        previousRoute: UserRoutes.DASHBOARDS_CREATE_PAGE_STEP_2,
        route: UserRoutes.DASHBOARDS_CREATE_PAGE_STEP_3,
        handleNext: handleCreateDashboard,
      },
    ],
  });

  return (
    <Fragment>
      <HeroCard
        endContent={
          <section className="w-full flex items-center gap-2 flex-wrap">
            {!isFirstStep && (
              <Button
                size="sm"
                variant="ghost"
                startContent={
                  isRtl ? (
                    <ArrowRight className="size-4" />
                  ) : (
                    <ArrowLeft className="size-4" />
                  )
                }
                color="primary"
                onPress={() => {
                  setIsSafeToNavigate(false);
                  prev();
                }}
              >
                <p>{buttons?.previous}</p>
              </Button>
            )}

            <Button
              size="sm"
              isDisabled={!isSafeToNavigate}
              disabled={!isSafeToNavigate}
              color="primary"
              onPress={() => {
                setIsSafeToNavigate(false);
                next();
              }}
              endContent={
                isRtl ? (
                  <ArrowLeft className="size-4" />
                ) : (
                  <ArrowRight className="size-4" />
                )
              }
            >
              <p>{isLastStep ? buttons?.save : buttons?.next}</p>
            </Button>

            <Button
              variant="flat"
              size="sm"
              startContent={<XIcon className="size-4" />}
              color="danger"
              className="ms-auto"
              onPress={() => {
                clearDashboardDraft();
                setIsSafeToNavigate(false);
                push({ href: UserRoutes.DASHBOARDS_UNPUBLISHED_PAGE });
              }}
            >
              <p>{buttons?.cancel}</p>
            </Button>
          </section>
        }
      >
        <h1 className="text-xl font-bold text-brand-steel">
          {addNewDashboard.addNewDashboard}
        </h1>

        {previewBoxes.map((box) => (
          <PreviewBox key={box.title} title={box.title} content={box.content} />
        ))}
      </HeroCard>

      <BreadcrumbsComponent crumbs={crumbs} />
    </Fragment>
  );
}
