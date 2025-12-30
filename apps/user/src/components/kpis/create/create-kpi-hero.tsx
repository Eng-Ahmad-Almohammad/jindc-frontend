"use client";

import { useCreateKPI } from "@/hooks";
import { useKPIsStore } from "@/stores";
import { Button, Chip, addToast } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useStepsHelper } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { HeroCard, PreviewBox } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { ArrowLeft, ArrowRight, XIcon } from "lucide-react";
import React, { useMemo } from "react";

export function CreateKPIHero() {
  const { locale, isRtl } = useI18n();
  const { push } = useCustomRouter();
  const { isSafeToNavigate, clearKpiDraft, kpiDraft, setIsSafeToNavigate } =
    useKPIsStore();
  const { mutateAsync: createKPI } = useCreateKPI();

  const { addNewKPI } = locale.user.kpis;
  const { buttons } = locale.common.global;

  const LucideIcon = getLucideIconComponent(kpiDraft?.icon || "");

  const previewBoxes = useMemo(
    () => [
      {
        title: addNewKPI.selectedBigNumber,
        content: kpiDraft?.superset_chart_id,
      },
      {
        title: addNewKPI.selectedName,
        content:
          kpiDraft?.name_en && kpiDraft?.name_ar ? (
            <div className="flex flex-wrap gap-1">
              <p>{kpiDraft?.name_en}</p>
              <span>{"-"}</span>
              <p>{kpiDraft?.name_ar}</p>
            </div>
          ) : null,
      },
      {
        title: addNewKPI.selectedUnit,
        content:
          kpiDraft?.unit_en && kpiDraft?.unit_ar ? (
            <div className="flex flex-wrap gap-1">
              <p>{kpiDraft?.unit_en}</p>
              <span>{"-"}</span>
              <p>{kpiDraft?.unit_ar}</p>
            </div>
          ) : null,
      },
      {
        title: addNewKPI.selectedPeriod,
        content: kpiDraft?.refresh_period ? (
          <p>{kpiDraft?.refresh_period}</p>
        ) : null,
      },
      {
        title: addNewKPI.selectedIcon,
        content:
          kpiDraft?.icon && LucideIcon ? (
            <LucideIcon className="size-4" />
          ) : null,
      },
      {
        title: addNewKPI.selectedPositiveChangeColor,
        content: kpiDraft?.positive_change_color ? (
          <div
            className="size-3 rounded-sm"
            style={{
              backgroundColor: kpiDraft?.positive_change_color,
            }}
          />
        ) : null,
      },
      {
        title: addNewKPI.selectedNegativeChangeColor,
        content: kpiDraft?.negative_change_color ? (
          <div
            className="size-3 rounded-sm"
            style={{
              backgroundColor: kpiDraft?.negative_change_color,
            }}
          />
        ) : null,
      },
      {
        title: addNewKPI.selectedPlacements,
        content:
          kpiDraft?.placements?.length && kpiDraft?.placements?.length > 0 ? (
            <menu className="flex gap-1 flex-wrap">
              {kpiDraft?.placements?.map((placement) => (
                <Chip
                  key={placement.id}
                  color="primary"
                  variant="bordered"
                  size="sm"
                >
                  {placement.place}
                </Chip>
              ))}
            </menu>
          ) : null,
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [kpiDraft],
  );

  const handleCreateKPI = async () => {
    const response = await createKPI({ data: kpiDraft });

    if (response.success) {
      addToast({
        title: response.message,
        color: "success",
      });

      setTimeout(() => {
        clearKpiDraft();
        push({ href: UserRoutes.KPIS_PAGE });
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
    steps: [
      {
        previousRoute: UserRoutes.KPIS_PAGE,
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
              clearKpiDraft();
              setIsSafeToNavigate(false);
              push({ href: UserRoutes.KPIS_PAGE });
            }}
          >
            <p>{buttons?.cancel}</p>
          </Button>
        </section>
      }
    >
      <h1 className="text-xl font-bold text-brand-steel">{addNewKPI.title}</h1>

      <menu className="flex gap-x-6 gap-y-2 flex-wrap">
        {previewBoxes.map((box) => (
          <PreviewBox
            key={box.title}
            title={box.title}
            content={box?.content}
          />
        ))}
      </menu>
    </HeroCard>
  );
}
