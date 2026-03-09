"use client";

import { CreateKPISchema, createKPISchema } from "@/schemas";
import { useKPIsStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import {
  CustomColorPicker,
  CustomInput,
  CustomSelect,
  IconPicker,
  MultilingualInput,
  PeriodicDurationSelect,
  cn,
} from "@workspace/ui";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useDebounce } from "use-debounce";

const FirstColorPreset = "#10b981";
const SecondColorPreset = "#f44336";
const presets = [FirstColorPreset, SecondColorPreset];
const VALID_QUARTER_VALUES = ["1", "2", "3", "4"];

export function AdditionalInfoStep() {
  const { locale } = useI18n();
  const {
    kpiDraft,
    appendToKpiDraft,
    setIsSafeToNavigate,
    removeFromKpiDraft,
    isHydrated,
    isGovernorateKpi,
  } = useKPIsStore();

  const { control, reset, watch, setValue } = useForm({
    mode: "all",
    resolver: zodResolver(createKPISchema({ locale })),
  });

  const isInitializedFromDraftRef = useRef(false);

  const [debouncedChangeArgs, setDebouncedChangeArgs] = useState<{
    name: string;
    value: string;
  } | null>(null);

  const [debouncedArgs] = useDebounce(debouncedChangeArgs, 700);

  const { addNewKPI } = locale.user.kpis;
  const { refreshPeriod } = locale.common.forms.select;

  const refreshPeriodValue = watch("refresh_period");
  const positiveChangeColor = watch("positive_change_color");
  const negativeChangeColor = watch("negative_change_color");

  const periodicDurationValue = watch("periodic_duration");

  useEffect(() => {
    if (refreshPeriodValue === "year") {
      const shouldDefaultToYear =
        !periodicDurationValue ||
        VALID_QUARTER_VALUES.includes(periodicDurationValue);
      if (shouldDefaultToYear) {
        setValue("periodic_duration", String(new Date().getFullYear()));
        appendToKpiDraft({
          periodic_duration: String(new Date().getFullYear()),
        });
      }
    } else if (refreshPeriodValue === "quarter") {
      const shouldDefaultToQuarter =
        !periodicDurationValue ||
        !VALID_QUARTER_VALUES.includes(periodicDurationValue);
      if (shouldDefaultToQuarter) {
        setValue("periodic_duration", "1");
        appendToKpiDraft({
          periodic_duration: "1",
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshPeriodValue, setValue, periodicDurationValue]);

  useEffect(() => {
    if (!isHydrated || isInitializedFromDraftRef.current) return;

    const hasDraftValues =
      kpiDraft &&
      Object.values(kpiDraft).some(
        (value) => value !== undefined && value !== null && value !== "",
      );

    if (!hasDraftValues) return;

    reset(kpiDraft as Partial<CreateKPISchema> as CreateKPISchema);
    isInitializedFromDraftRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHydrated, kpiDraft]);

  useEffect(() => {
    const isSafeToNavigate = isGovernorateKpi
      ? !!kpiDraft?.name_en &&
        !!kpiDraft?.name_ar &&
        !!kpiDraft?.unit_en &&
        !!kpiDraft?.unit_ar
      : !!kpiDraft?.name_en &&
        !!kpiDraft?.name_ar &&
        !!kpiDraft?.unit_en &&
        !!kpiDraft?.unit_ar &&
        !!kpiDraft?.icon &&
        !!kpiDraft?.previous_value &&
        !!kpiDraft?.refresh_period &&
        !!kpiDraft?.positive_change_color &&
        !!kpiDraft?.negative_change_color;

    setIsSafeToNavigate(isSafeToNavigate);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kpiDraft]);

  useEffect(() => {
    if (debouncedArgs) {
      const { name, value } = debouncedArgs;

      if (value) {
        appendToKpiDraft({
          [name]: value as string,
        });
      } else {
        removeFromKpiDraft(name);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedArgs]);

  const handleChange = useCallback(
    ({ name, value }: { name: string; value: string }) => {
      setDebouncedChangeArgs({ name, value });
    },
    [],
  );

  return (
    <form className="grid md:grid-cols-4 gap-x-4 gap-y-6 pt-10 pb-20">
      <MultilingualInput
        inputType="input"
        control={control}
        nameAr="name_ar"
        nameEn="name_en"
        isRequiredAr
        isRequiredEn
        label={addNewKPI.enterKPIName}
        onChangeAr={(value) => handleChange({ name: "name_ar", value })}
        onChangeEn={(value) => handleChange({ name: "name_en", value })}
        className="md:col-span-2"
        inputProps={{
          maxLength: 100,
        }}
        withCounter
      />

      <MultilingualInput
        inputType="input"
        control={control}
        nameAr="unit_ar"
        nameEn="unit_en"
        isRequiredAr
        isRequiredEn
        label={addNewKPI.enterUnitName}
        onChangeAr={(value) => handleChange({ name: "unit_ar", value })}
        onChangeEn={(value) => handleChange({ name: "unit_en", value })}
        className="md:col-span-2"
        inputProps={{
          maxLength: 100,
        }}
        withCounter
      />

      {!isGovernorateKpi && (
        <>
          <CustomInput
            control={control}
            name="previous_value"
            label={addNewKPI.enterPreviousValue}
            className="md:col-span-2"
            onChange={(value) =>
              handleChange({ name: "previous_value", value })
            }
          />

          <CustomSelect
            control={control}
            name="refresh_period"
            variant="bordered"
            labelPlacement="outside-top"
            className={cn(
              refreshPeriodValue ? "md:col-span-1" : "md:col-span-2",
            )}
            label={addNewKPI.selectRefreshPeriod}
            onChange={(value) =>
              handleChange({ name: "refresh_period", value })
            }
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
            name="periodic_duration"
            refreshPeriod={refreshPeriodValue}
            onChange={(value) =>
              handleChange({ name: "periodic_duration", value })
            }
            variant="bordered"
            labelPlacement="outside-top"
          />

          <CustomColorPicker
            control={control}
            name="positive_change_color"
            label={addNewKPI.selectPositiveChangeColor}
            inputType="preset"
            presets={presets}
            disabledKeys={[negativeChangeColor]}
            onChange={(value) =>
              handleChange({ name: "positive_change_color", value })
            }
          />

          <CustomColorPicker
            control={control}
            name="negative_change_color"
            label={addNewKPI.selectNegativeChangeColor}
            inputType="preset"
            presets={presets}
            disabledKeys={[positiveChangeColor]}
            onChange={(value) =>
              handleChange({ name: "negative_change_color", value })
            }
          />

          <CustomColorPicker
            control={control}
            name="icon_color"
            label={addNewKPI.selectIconColor}
            onChange={(value) => handleChange({ name: "icon_color", value })}
          />

          <IconPicker
            control={control}
            name="icon"
            label={addNewKPI.selectIcon}
            onChange={(value) => handleChange({ name: "icon", value })}
          />
        </>
      )}
    </form>
  );
}
