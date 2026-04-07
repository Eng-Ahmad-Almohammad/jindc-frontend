"use client";

import { UpdateKPIFormSchema } from "@/schemas";
import { useKPIsStore } from "@/stores";
import { useI18n } from "@workspace/i18n";
import {
  ChangeColorPicker,
  CustomColorPicker,
  CustomInput,
  CustomSelect,
  IconPicker,
  MultilingualInput,
  PeriodicDurationSelect,
} from "@workspace/ui";
import React, { Fragment, useEffect } from "react";
import {
  Control,
  UseFormReset,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";

export function UpdateKpiForm({
  control,
  reset,
  watch,
  setValue,
}: {
  control: Control<UpdateKPIFormSchema>;
  reset: UseFormReset<UpdateKPIFormSchema>;
  watch: UseFormWatch<UpdateKPIFormSchema>;
  setValue: UseFormSetValue<UpdateKPIFormSchema>;
}) {
  const { locale } = useI18n();

  const { selectedKpi, isUpdateModalOpen } = useKPIsStore();

  const { addNewKPI, updateKPI: updateKPILocale } = locale.user.kpis;
  const { refreshPeriod } = locale.common.forms.select;

  const refreshPeriodValue = watch("refresh_period");
  const positiveChangeColor = watch("positive_change_color");
  const negativeChangeColor = watch("negative_change_color");

  useEffect(() => {
    if (!selectedKpi || !isUpdateModalOpen) return;

    const mapping = {
      year: selectedKpi?.current_year || "",
      quarter: selectedKpi?.current_quarter || "",
    };

    const periodic_duration: string = (
      mapping[selectedKpi?.refresh_period as keyof typeof mapping] || ""
    )?.toString();

    reset({
      previous_value: "",
      ...selectedKpi,
      placements: [],
      periodic_duration,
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

      <CustomSelect
        control={control}
        name="refresh_period"
        variant="bordered"
        labelPlacement="outside-top"
        label={addNewKPI.selectRefreshPeriod}
        className="md:col-span-3"
        options={[
          { id: "year", label: refreshPeriod.year },
          {
            id: "quarter",
            label: refreshPeriod.quarter,
          },
        ]}
      />

      <PeriodicDurationSelect
        control={control}
        className="md:col-span-3"
        name="periodic_duration"
        refreshPeriod={refreshPeriodValue}
        variant="bordered"
        labelPlacement="outside-top"
        setValue={setValue}
      />

      <CustomInput
        control={control}
        name="previous_value"
        label={updateKPILocale.enterPreviousValue}
        className="md:col-span-3"
        isRequired={false}
      />

      <ChangeColorPicker
        positiveChangeColor={positiveChangeColor ?? ""}
        negativeChangeColor={negativeChangeColor ?? ""}
        setValue={setValue}
      />

      <CustomColorPicker
        control={control}
        name="icon_color"
        label={updateKPILocale.selectIconColor}
        className="md:col-span-3"
      />

      <IconPicker
        control={control}
        name="icon"
        label={addNewKPI.selectIcon}
        className="md:col-span-3"
      />
    </Fragment>
  );
}
