"use client";

import { CreateTrendingKpiPreviewBox } from "@/components";
import { useCreateTrendingKPI } from "@/hooks";
import { useTrendingKPIsStore } from "@/stores";
import { Button, addToast } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useStepsHelper } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { HeroCard } from "@workspace/ui";
import { ArrowLeft, ArrowRight, XIcon } from "lucide-react";
import React from "react";

export function CreateTrendingKpiHero() {
  const { locale, isRtl } = useI18n();
  const { push } = useCustomRouter();

  const {
    isSafeToNavigate,
    trendingKpiDraft,
    setIsSafeToNavigate,
    href,
    isPlacementsLocked,
    abortTrendingKpiCreation,
  } = useTrendingKPIsStore();

  const { mutateAsync: createTrendingKPI, isPending: isCreatingTrendingKPI } =
    useCreateTrendingKPI();

  const { addNewKPI } = locale.user.kpis;
  const { buttons } = locale.common.global;

  const handleCreateTrendingKPI = async () => {
    const { section_placements, placements, ...rest } = trendingKpiDraft;

    const refinedPlacements =
      trendingKpiDraft?.place === "main"
        ? placements?.map((placement) => ({
            place: trendingKpiDraft?.place,
            topic_id: placement.id,
          }))
        : placements?.map((placement) => ({
            place: trendingKpiDraft?.place,
            place_id: placement.id,
            topic_id: section_placements?.[0]?.id || "",
          }));

    const response = await createTrendingKPI({
      data: {
        ...rest,
        placements: refinedPlacements,
      },
    });

    addToast({
      title: response.message,
      color: response.success ? "success" : "danger",
    });

    if (response.success) {
      setTimeout(() => {
        const hrefToNavigate = href ?? UserRoutes.HOME_PAGE;
        abortTrendingKpiCreation();

        push({ href: hrefToNavigate });
      }, 1000);
    }
  };

  const { prev, next, isFirstStep, isLastStep } = useStepsHelper({
    isSafeToNavigate,
    setIsSafeToNavigate,
    steps: isPlacementsLocked
      ? [
          {
            previousRoute: href || UserRoutes.TOPICS_PAGE,
            route: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_1,
            nextRoute: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_3,
          },
          {
            previousRoute: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_1,
            route: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_3,
            nextRoute: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_4,
          },
          {
            previousRoute: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_3,
            route: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_4,
            handleNext: handleCreateTrendingKPI,
          },
        ]
      : [
          {
            previousRoute: href || UserRoutes.TOPICS_PAGE,
            route: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_1,
            nextRoute: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_2,
          },
          {
            previousRoute: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_1,
            route: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_2,
            nextRoute: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_3,
          },
          {
            previousRoute: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_2,
            route: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_3,
            nextRoute: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_4,
          },
          {
            previousRoute: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_3,
            route: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_4,
            handleNext: handleCreateTrendingKPI,
          },
        ],
  });

  return (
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
            isLoading={isCreatingTrendingKPI}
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
              const hrefToNavigate = href || UserRoutes.TOPICS_PAGE;
              abortTrendingKpiCreation();
              push({ href: hrefToNavigate });
            }}
          >
            <p>{buttons?.cancel}</p>
          </Button>
        </section>
      }
    >
      <h1 className="text-xl font-bold text-brand-steel">{addNewKPI.title}</h1>
      <CreateTrendingKpiPreviewBox />
    </HeroCard>
  );
}
