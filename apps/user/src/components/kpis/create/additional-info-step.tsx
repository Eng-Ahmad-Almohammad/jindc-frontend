"use client";

import { CreateKPISchema, createKPISchema } from "@/schemas";
import { useKPIsStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import {
  ColorPicker,
  CustomSelect,
  IconPicker,
  MultilingualInput,
} from "@workspace/ui";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useDebounce } from "use-debounce";

export function AdditionalInfoStep() {
  const { locale } = useI18n();
  const {
    kpiDraft,
    appendToKpiDraft,
    setIsSafeToNavigate,
    removeFromKpiDraft,
    isHydrated,
  } = useKPIsStore();

  const { control, reset } = useForm<CreateKPISchema>({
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
    if (
      kpiDraft?.name_en &&
      kpiDraft?.name_ar &&
      kpiDraft?.unit_en &&
      kpiDraft?.unit_ar &&
      kpiDraft?.icon &&
      kpiDraft?.refresh_period &&
      kpiDraft?.positive_change_color &&
      kpiDraft?.negative_change_color
    ) {
      setIsSafeToNavigate(true);
    } else {
      setIsSafeToNavigate(false);
    }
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
    <form className="grid md:grid-cols-2 gap-x-4 gap-y-6">
      <MultilingualInput
        inputType="input"
        control={control}
        nameAr="name_ar"
        nameEn="name_en"
        isRequiredAr
        isRequiredEn
        label={addNewKPI.enterKPIName}
        defaultExpandedKeys={["lang"]}
        onChangeAr={(value) => handleChange({ name: "name_ar", value })}
        onChangeEn={(value) => handleChange({ name: "name_en", value })}
      />

      <MultilingualInput
        inputType="input"
        control={control}
        nameAr="unit_ar"
        nameEn="unit_en"
        isRequiredAr
        isRequiredEn
        label={addNewKPI.enterUnitName}
        defaultExpandedKeys={["lang"]}
        onChangeAr={(value) => handleChange({ name: "unit_ar", value })}
        onChangeEn={(value) => handleChange({ name: "unit_en", value })}
      />

      <IconPicker
        control={control}
        name="icon"
        label={addNewKPI.selectIcon}
        onChange={(value) => handleChange({ name: "icon", value })}
      />

      <CustomSelect
        control={control}
        name="refresh_period"
        variant="bordered"
        labelPlacement="outside-top"
        label={addNewKPI.selectRefreshPeriod}
        onChange={(value) => handleChange({ name: "refresh_period", value })}
        options={[
          { id: "year", label: refreshPeriod.year },
          {
            id: "quarter",
            label: refreshPeriod.quarter,
          },
        ]}
      />

      <ColorPicker
        control={control}
        name="positive_change_color"
        label={addNewKPI.selectPositiveChangeColor}
        description={addNewKPI.selectPositiveChangeColorDefault}
        // defaultValue="#10b981"
        onChange={(value) =>
          handleChange({ name: "positive_change_color", value })
        }
      />

      <ColorPicker
        control={control}
        name="negative_change_color"
        label={addNewKPI.selectNegativeChangeColor}
        description={addNewKPI.selectNegativeChangeColorDefault}
        // defaultValue="#ef4444"
        onChange={(value) =>
          handleChange({ name: "negative_change_color", value })
        }
      />
    </form>
  );
}
