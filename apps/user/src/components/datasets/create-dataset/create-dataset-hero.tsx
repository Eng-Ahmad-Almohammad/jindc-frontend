"use client";

import { useCreateDataset } from "@/hooks";
import { useDatasetStore } from "@/stores";
import { Button, Chip, addToast } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useStepsHelper } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, HeroCard, PreviewBox } from "@workspace/ui";
import { ArrowLeft, ArrowRight, XIcon } from "lucide-react";
import React, { Fragment } from "react";

export function CreateDatasetHero() {
  const { locale, isRtl } = useI18n();
  const { push } = useCustomRouter();
  const {
    isSafeToNavigate,
    abortDatasetCreation,
    datasetDraft,
    setIsSafeToNavigate,
    href,
    isNodeLocked,
  } = useDatasetStore();
  const { lang } = useI18n();
  const { mutateAsync: createDataset } = useCreateDataset();

  const { addNewDataset, hero } = locale.user.datasets;
  const { buttons } = locale.common.global;

  const { home } = locale.common.global.breadcrumbs;

  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: home },
    { route: UserRoutes.DATASETS_UNPUBLISHED_PAGE, title: hero?.title },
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

      setTimeout(() => {
        const hrefToNavigate = href || UserRoutes.DATASETS_UNPUBLISHED_PAGE;

        abortDatasetCreation();
        push({ href: hrefToNavigate });
      }, 1000);
    } else {
      addToast({
        title: response.message,
        color: "danger",
      });
    }
  };

  const previewBoxes = [
    {
      title: addNewDataset.selectedDataset,
      content:
        datasetDraft?.superset_id &&
        (datasetDraft?.superset_table_name || datasetDraft?.superset_id),
    },
    {
      title: addNewDataset.selectedFolder,
      content:
        (datasetDraft?.node &&
          localize({ key: "node_name", lang, object: datasetDraft })) ||
        datasetDraft?.node,
    },
    {
      title: addNewDataset.enteredDatasetName,
      content:
        datasetDraft?.name_en && datasetDraft?.name_ar ? (
          <div className="flex flex-wrap gap-3">
            <p>{datasetDraft?.name_en}</p>
            <span>{"-"}</span>
            <p>{datasetDraft?.name_ar}</p>
          </div>
        ) : null,
    },
    {
      title: addNewDataset.selectedColumns,
      content:
        datasetDraft?.selected_columns?.length &&
        datasetDraft?.selected_columns?.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {datasetDraft?.selected_columns?.map((column) => (
              <Chip
                key={column?.name}
                className="flex items-center gap-2"
                color="primary"
                size="sm"
                variant="bordered"
              >
                <span className="font-bold">{column?.name}</span>
                <span>{":"}</span>
                <span>{column?.label}</span>
              </Chip>
            ))}
          </div>
        ) : null,
    },
  ];

  const { prev, next, isFirstStep, isLastStep } = useStepsHelper({
    isSafeToNavigate,
    setIsSafeToNavigate,
    steps: isNodeLocked
      ? [
          {
            previousRoute: UserRoutes.DATASETS_UNPUBLISHED_PAGE,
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
            previousRoute: UserRoutes.DATASETS_UNPUBLISHED_PAGE,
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
                const hrefToNavigate =
                  href || UserRoutes.DATASETS_UNPUBLISHED_PAGE;

                abortDatasetCreation();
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

        <menu className="flex flex-col gap-x-6 gap-y-2 p-5">
          {previewBoxes.map((box) => (
            <PreviewBox
              key={box.title}
              title={box.title}
              content={box.content}
            />
          ))}
        </menu>
      </HeroCard>
    </Fragment>
  );
}
