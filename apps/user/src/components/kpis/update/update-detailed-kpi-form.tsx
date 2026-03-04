"use client";

import { UpdateDetailsKPIFormSchema } from "@/schemas";
import { useKPIsStore } from "@/stores";
import { useI18n } from "@workspace/i18n";
import { MultilingualInput } from "@workspace/ui";
import React, { Fragment, useEffect } from "react";
import { Control, UseFormReset } from "react-hook-form";

export function UpdateDetailedKpiForm({
  control,
  reset,
}: {
  control: Control<UpdateDetailsKPIFormSchema>;
  reset: UseFormReset<UpdateDetailsKPIFormSchema>;
}) {
  const { locale } = useI18n();

  const { selectedKpi, isUpdateModalOpen } = useKPIsStore();

  const { addNewKPI } = locale.user.kpis;

  useEffect(() => {
    if (!selectedKpi || !isUpdateModalOpen) return;
    reset({
      ...selectedKpi,
    });
  }, [selectedKpi, isUpdateModalOpen, reset]);

  return (
    <Fragment>
      <MultilingualInput
        inputType="input"
        control={control}
        nameAr="name_ar"
        nameEn="name_en"
        isRequiredAr
        isRequiredEn
        label={addNewKPI.enterKPIName}
        className="md:col-span-3"
      />

      <MultilingualInput
        inputType="input"
        control={control}
        nameAr="unit_ar"
        nameEn="unit_en"
        isRequiredAr
        isRequiredEn
        label={addNewKPI.enterUnitName}
        className="md:col-span-3"
      />
    </Fragment>
  );
}
