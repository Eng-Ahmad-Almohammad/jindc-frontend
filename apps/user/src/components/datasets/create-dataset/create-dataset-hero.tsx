"use client";

import { useCreateDataset } from "@/hooks";
import { useDatasetStore } from "@/stores";
import { Button, Chip, addToast } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { HeroCard } from "@workspace/ui";
import { ArrowLeft, ArrowRight, XIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { ReactNode, useMemo } from "react";

const HeroContent = ({
  title,
  content,
}: {
  title: string;
  content?: ReactNode | null;
}) => {
  if (!content) return null;

  return (
    <section className="w-full flex items-center gap-2">
      <h3 className="text-sm font-bold">{title}</h3>
      <p className="text-xs">{content}</p>
    </section>
  );
};

export function CreateDatasetHero() {
  const { locale, isRtl } = useI18n();
  const { push } = useCustomRouter();
  const pathname = usePathname();
  const {
    isSafeToNavigate,
    clearDatasetDraft,
    datasetDraft,
    setIsSafeToNavigate,
  } = useDatasetStore();
  const { mutateAsync: createDataset } = useCreateDataset();

  const { addNewDataset } = locale.user.datasets;
  const { buttons } = locale.common.global;

  const { isStep1, isStep2, isStep3, isStep4 } = useMemo(() => {
    const isStep1 = !pathname.includes("create/");
    const isStep2 = pathname.includes("create/columns");
    const isStep3 = pathname.includes("create/folder");
    const isStep4 = pathname.includes("create/name");

    return { isStep1, isStep2, isStep3, isStep4 };
  }, [pathname]);

  console.log(datasetDraft);

  const handleCreateDataset = async () => {
    const response = await createDataset({ data: datasetDraft });

    if (response.success) {
      addToast({
        title: response.message,
        color: "success",
      });

      setTimeout(() => {
        clearDatasetDraft();
        push({ href: UserRoutes.DATASETS_UNPUBLISHED_PAGE });
      }, 1000);
    } else {
      addToast({
        title: response.message,
        color: "danger",
      });
    }
  };

  const handlePrevious = async () => {
    if (isStep1) {
      push({ href: UserRoutes.DATASETS_UNPUBLISHED_PAGE });
    } else if (isStep2) {
      push({ href: UserRoutes.DATASETS_CREATE_PAGE_STEP_1 });
    } else if (isStep3) {
      push({ href: UserRoutes.DATASETS_CREATE_PAGE_STEP_2 });
    } else if (isStep4) {
      push({ href: UserRoutes.DATASETS_CREATE_PAGE_STEP_3 });
    }
  };

  const handleNext = async () => {
    if (isSafeToNavigate) {
      setIsSafeToNavigate(false);

      if (isStep1) {
        push({ href: UserRoutes.DATASETS_CREATE_PAGE_STEP_2 });
      } else if (isStep2) {
        push({ href: UserRoutes.DATASETS_CREATE_PAGE_STEP_3 });
      } else if (isStep3) {
        push({ href: UserRoutes.DATASETS_CREATE_PAGE_STEP_4 });
      } else if (isStep4) {
        await handleCreateDataset();
      }
    }
  };

  return (
    <HeroCard
      endContent={
        <section className="w-full flex items-center gap-2 flex-wrap">
          {!isStep1 && (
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
                handlePrevious();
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
              handleNext();
            }}
            endContent={
              isRtl ? (
                <ArrowLeft className="size-4" />
              ) : (
                <ArrowRight className="size-4" />
              )
            }
          >
            <p>{isStep4 ? buttons?.save : buttons?.next}</p>
          </Button>

          <Button
            variant="flat"
            size="sm"
            startContent={<XIcon className="size-4" />}
            color="danger"
            className="ms-auto"
            onPress={() => {
              clearDatasetDraft();
              setIsSafeToNavigate(false);
              push({ href: UserRoutes.DATASETS_UNPUBLISHED_PAGE });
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

      <HeroContent
        title={addNewDataset.selectedDataset}
        content={datasetDraft?.superset_id}
      />

      <HeroContent
        title={addNewDataset.selectedColumns}
        content={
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
          ) : null
        }
      />

      <HeroContent
        title={addNewDataset.selectedFolder}
        content={datasetDraft?.node}
      />

      <HeroContent
        title={addNewDataset.enteredDatasetName}
        content={
          datasetDraft?.name_en && datasetDraft?.name_ar ? (
            <div className="flex flex-wrap gap-3">
              <p>{datasetDraft?.name_en}</p>
              <span>{"-"}</span>
              <p>{datasetDraft?.name_ar}</p>
            </div>
          ) : null
        }
      />
    </HeroCard>
  );
}
