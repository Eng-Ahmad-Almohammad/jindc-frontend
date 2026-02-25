"use client";

import { DatasetPreviewBox } from "@/components";
import { useCreateDataset } from "@/hooks";
import { useDatasetStore } from "@/stores";
import { Button, addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useStepsHelper } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import { ArrowLeft, ArrowRight, XIcon } from "lucide-react";
import React, { Fragment } from "react";

export function CreateDatasetHero() {
  const { locale, isRtl } = useI18n();
  const { push } = useCustomRouter();
  const queryClient = useQueryClient();
  const {
    isSafeToNavigate,
    datasetDraft,
    setIsSafeToNavigate,
    href,
    isNodeLocked,
    clearDatasetDraft,
  } = useDatasetStore();

  const { mutateAsync: createDataset, isPending: isCreatingDataset } =
    useCreateDataset();

  const { addNewDataset } = locale.user.datasets;
  const { buttons } = locale.common.global;

  const { home } = locale.common.global.breadcrumbs;

  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: home },
    {
      route: UserRoutes.DATASETS_CREATE_PAGE_STEP_1,
      title: addNewDataset.addNewDataset,
    },
  ];

  const handleCreateDataset = async () => {
    const response = await createDataset({ data: datasetDraft });

    if (response.success) {
      addToast({
        title: response.message,
        color: "success",
      });

      await queryClient.invalidateQueries({
        queryKey: ["GetDatasets"],
      });

      setTimeout(() => {
        const hrefToNavigate = href || UserRoutes.HOME_PAGE;

        clearDatasetDraft();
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
    steps: isNodeLocked
      ? [
          {
            previousRoute: UserRoutes.HOME_PAGE,
            route: UserRoutes.DATASETS_CREATE_PAGE_STEP_1,
            nextRoute: UserRoutes.DATASETS_CREATE_PAGE_STEP_2,
          },
          {
            previousRoute: UserRoutes.DATASETS_CREATE_PAGE_STEP_1,
            route: UserRoutes.DATASETS_CREATE_PAGE_STEP_2,
            nextRoute: UserRoutes.DATASETS_CREATE_PAGE_STEP_4,
          },
          {
            previousRoute: UserRoutes.DATASETS_CREATE_PAGE_STEP_2,
            route: UserRoutes.DATASETS_CREATE_PAGE_STEP_4,
            handleNext: handleCreateDataset,
          },
        ]
      : [
          {
            previousRoute: UserRoutes.HOME_PAGE,
            route: UserRoutes.DATASETS_CREATE_PAGE_STEP_1,
            nextRoute: UserRoutes.DATASETS_CREATE_PAGE_STEP_2,
          },
          {
            previousRoute: UserRoutes.DATASETS_CREATE_PAGE_STEP_1,
            route: UserRoutes.DATASETS_CREATE_PAGE_STEP_2,
            nextRoute: UserRoutes.DATASETS_CREATE_PAGE_STEP_3,
          },
          {
            previousRoute: UserRoutes.DATASETS_CREATE_PAGE_STEP_2,
            route: UserRoutes.DATASETS_CREATE_PAGE_STEP_3,
            nextRoute: UserRoutes.DATASETS_CREATE_PAGE_STEP_4,
          },
          {
            previousRoute: UserRoutes.DATASETS_CREATE_PAGE_STEP_3,
            route: UserRoutes.DATASETS_CREATE_PAGE_STEP_4,
            handleNext: handleCreateDataset,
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
              isLoading={isCreatingDataset}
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

                clearDatasetDraft();
                push({ href: hrefToNavigate });
              }}
            >
              <p>{buttons?.cancel}</p>
            </Button>
          </section>
        }
      >
        <h1 className="text-xl font-bold text-brand-steel">
          {addNewDataset.addNewDataset}
        </h1>

        <DatasetPreviewBox />
      </HeroCard>
    </Fragment>
  );
}
