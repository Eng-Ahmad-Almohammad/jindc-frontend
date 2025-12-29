"use client";

import { CreateDatasetSchema, createDatasetSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { MultilingualInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

export function SelectNameStep() {
  const { locale } = useI18n();

  const { control, watch } = useForm<CreateDatasetSchema>({
    mode: "all",
    resolver: zodResolver(createDatasetSchema()),
  });

  const { addNewDataset } = locale.user.datasets;

  const nameEn = watch("name_en");
  const nameAr = watch("name_ar");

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
      />
    </section>
  );
}
