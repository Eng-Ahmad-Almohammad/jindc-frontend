"use client";

import { CreateKPIPreviewBox } from "@/components";
import { useCreateKPI } from "@/hooks";
import { useKPIsStore } from "@/stores";
import { Button, addToast } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useStepsHelper } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import { ArrowLeft, ArrowRight, XIcon } from "lucide-react";
import React, { Fragment } from "react";

export function CreateKPIHero() {
  const { locale, isRtl } = useI18n();
  const { push } = useCustomRouter();
  const {
    isSafeToNavigate,
    kpiDraft,
    setIsSafeToNavigate,
    href,
    isPlacementsLocked,
    clearKpiDraft,
  } = useKPIsStore();
  const { mutateAsync: createKPI } = useCreateKPI();

  const { hero, addNewKPI } = locale.user.kpis;
  const { buttons } = locale.common.global;
  const { home } = locale.common.global.breadcrumbs;

  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: home },
    { route: UserRoutes.TOPICS_PAGE, title: hero?.title },
    { route: UserRoutes.KPI_CREATE_PAGE_STEP_1, title: addNewKPI.title },
  ];

  const handleCreateKPI = async () => {
    const response = await createKPI({
      data: {
        ...kpiDraft,
        ...(kpiDraft?.refresh_period === "year"
          ? {
              curerent_year: kpiDraft?.periodic_duration,
            }
          : {
              curerent_quarter: kpiDraft?.periodic_duration,
            }),
      },
    });

    if (response.success) {
      addToast({
        title: response.message,
        color: "success",
      });

      setTimeout(() => {
        const hrefToNavigate = href ?? UserRoutes.TOPICS_PAGE;

        clearKpiDraft();
        push({ href: hrefToNavigate });
      }, 1000);
    } else {
      addToast({
        title: response.message,
        color: "danger",
      });
    }
  };

  const { prev, next, isFirstStep, isLastStep } = useStepsHelper({
    isSafeToNavigate,
    setIsSafeToNavigate,
    steps: isPlacementsLocked
      ? [
          {
            previousRoute: UserRoutes.HOME_PAGE,
            route: UserRoutes.KPI_CREATE_PAGE_STEP_1,
            nextRoute: UserRoutes.KPI_CREATE_PAGE_STEP_2,
          },
          {
            previousRoute: UserRoutes.KPI_CREATE_PAGE_STEP_1,
            route: UserRoutes.KPI_CREATE_PAGE_STEP_2,
            handleNext: handleCreateKPI,
          },
        ]
      : [
          {
            previousRoute: UserRoutes.HOME_PAGE,
            route: UserRoutes.KPI_CREATE_PAGE_STEP_1,
            nextRoute: UserRoutes.KPI_CREATE_PAGE_STEP_2,
          },
          {
            previousRoute: UserRoutes.KPI_CREATE_PAGE_STEP_1,
            route: UserRoutes.KPI_CREATE_PAGE_STEP_2,
            nextRoute: UserRoutes.KPI_CREATE_PAGE_STEP_3,
          },
          {
            previousRoute: UserRoutes.KPI_CREATE_PAGE_STEP_2,
            route: UserRoutes.KPI_CREATE_PAGE_STEP_3,
            handleNext: handleCreateKPI,
          },
        ],
  });

  return (
    <Fragment>
      <BreadcrumbsComponent crumbs={crumbs} />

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
                const hrefToNavigate = href || UserRoutes.HOME_PAGE;

                clearKpiDraft();

                push({ href: hrefToNavigate });
              }}
            >
              <p>{buttons?.cancel}</p>
            </Button>
          </section>
        }
      >
        <h1 className="text-xl font-bold text-brand-steel">
          {addNewKPI.title}
        </h1>

        <CreateKPIPreviewBox />
      </HeroCard>
    </Fragment>
  );
}
