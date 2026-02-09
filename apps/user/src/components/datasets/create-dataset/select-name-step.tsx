"use client";

import { CreateDatasetSchema, createDatasetSchema } from "@/schemas";
import { useDatasetStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { MultilingualInput } from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function SelectNameStep() {
  const { locale } = useI18n();
  const {
    appendToDatasetDraft,
    datasetDraft,
    setIsSafeToNavigate,
    removeFromDatasetDraft,
  } = useDatasetStore();

  const { control, watch } = useForm<CreateDatasetSchema>({
    mode: "all",
    resolver: zodResolver(createDatasetSchema({ locale })),
  });

  const { addNewDataset } = locale.user.datasets;

  const nameEn = watch("name_en");
  const nameAr = watch("name_ar");

  useEffect(() => {
    if (datasetDraft?.name_en && datasetDraft?.name_ar) {
      setIsSafeToNavigate(true);
    } else {
      setIsSafeToNavigate(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [datasetDraft]);

  return (
    <section className="w-full flex flex-col gap-5">
      <MultilingualInput
        control={control}
        inputType="input"
        nameAr="name_ar"
        nameEn="name_en"
        defaultValueAr={nameAr}
        defaultValueEn={nameEn}
        isRequiredAr
        isRequiredEn
        label={addNewDataset.enterDatasetName}
        defaultExpandedKeys={["lang"]}
        onChangeAr={(value) => {
          if (value) {
            appendToDatasetDraft({
              name_ar: value as string,
            });
          } else {
            removeFromDatasetDraft("name_ar");
          }
        }}
        onChangeEn={(value) => {
          if (value) {
            appendToDatasetDraft({
              name_en: value as string,
            });
          } else {
            removeFromDatasetDraft("name_en");
          }
        }}
      />
    </section>
  );
}
