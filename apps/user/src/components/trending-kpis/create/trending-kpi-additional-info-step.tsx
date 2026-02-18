"use client";

import { CreateTrendingKPISchema, createTrendingKPISchema } from "@/schemas";
import { useTrendingKPIsStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import {
  CustomColorPicker,
  CustomInput,
  IconPicker,
  MultilingualInput,
} from "@workspace/ui";
import React, { useCallback, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";

const FirstColorPreset = "#10b981";
const SecondColorPreset = "#f44336";
const presets = [FirstColorPreset, SecondColorPreset];

export function TrendingKpiAdditionalInfoStep() {
  const { locale } = useI18n();

  const {
    trendingKpiDraft,
    appendToTrendingKpiDraft,
    setIsSafeToNavigate,
    removeFromTrendingKpiDraft,
  } = useTrendingKPIsStore();

  const { control, reset, watch } = useForm({
    mode: "all",
    resolver: zodResolver(createTrendingKPISchema({ locale })),
  });

  const positiveChangeColor = watch("positive_change_color");
  const negativeChangeColor = watch("negative_change_color");

  const isInitializedFromDraftRef = useRef(false);

  const { addNewKPI } = locale.user.kpis;
  const addNewKPITexts = addNewKPI;

  useEffect(() => {
    if (isInitializedFromDraftRef.current) return;

    const hasDraftValues =
      trendingKpiDraft &&
      Object.values(trendingKpiDraft).some(
        (value) => value !== undefined && value !== null && value !== "",
      );

    if (!hasDraftValues) return;

    reset({
      ...trendingKpiDraft,
      cache_refresh_interval_hours:
        trendingKpiDraft?.cache_refresh_interval_hours?.toString(),
      max_cached_trend_points:
        trendingKpiDraft?.max_cached_trend_points?.toString(),
    });

    isInitializedFromDraftRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInitializedFromDraftRef]);

  useEffect(() => {
    if (
      trendingKpiDraft?.source_en &&
      trendingKpiDraft?.source_ar &&
      trendingKpiDraft?.icon &&
      trendingKpiDraft?.unit_en &&
      trendingKpiDraft?.unit_ar &&
      trendingKpiDraft?.x_axis_label_en &&
      trendingKpiDraft?.x_axis_label_ar &&
      trendingKpiDraft?.y_axis_label_en &&
      trendingKpiDraft?.y_axis_label_ar &&
      trendingKpiDraft?.positive_change_color &&
      trendingKpiDraft?.negative_change_color &&
      trendingKpiDraft?.cached_trend_color &&
      trendingKpiDraft?.cache_refresh_interval_hours &&
      trendingKpiDraft?.max_cached_trend_points
    ) {
      setIsSafeToNavigate(true);
    } else {
      setIsSafeToNavigate(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trendingKpiDraft]);

  const handleChange = useCallback(
    ({ name, value }: { name: string; value: string }) => {
      if (value) {
        appendToTrendingKpiDraft({
          [name]: value,
        });
      } else {
        removeFromTrendingKpiDraft(name);
      }
    },
    [appendToTrendingKpiDraft, removeFromTrendingKpiDraft],
  );

  return (
    <form className="grid md:grid-cols-6 gap-x-4 gap-y-6 p-5 pb-20 items-end">
      <MultilingualInput
        inputType="input"
        control={control}
        nameAr="source_ar"
        nameEn="source_en"
        isRequiredAr
        isRequiredEn
        label={addNewKPITexts.enterSourceName}
        onChangeAr={(value) => handleChange({ name: "source_ar", value })}
        onChangeEn={(value) => handleChange({ name: "source_en", value })}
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
        onChangeAr={(value) => handleChange({ name: "unit_ar", value })}
        onChangeEn={(value) => handleChange({ name: "unit_en", value })}
        className="md:col-span-3"
      />

      <MultilingualInput
        inputType="input"
        control={control}
        nameAr="x_axis_label_ar"
        nameEn="x_axis_label_en"
        isRequiredAr
        isRequiredEn
        label={addNewKPITexts.enterXAxisLabel}
        onChangeAr={(value) => handleChange({ name: "x_axis_label_ar", value })}
        onChangeEn={(value) => handleChange({ name: "x_axis_label_en", value })}
        className="md:col-span-3"
      />

      <MultilingualInput
        inputType="input"
        control={control}
        nameAr="y_axis_label_ar"
        nameEn="y_axis_label_en"
        isRequiredAr
        isRequiredEn
        label={addNewKPITexts.enterYAxisLabel}
        onChangeAr={(value) => handleChange({ name: "y_axis_label_ar", value })}
        onChangeEn={(value) => handleChange({ name: "y_axis_label_en", value })}
        className="md:col-span-3"
      />

      <CustomColorPicker<CreateTrendingKPISchema>
        control={control}
        name="positive_change_color"
        label={addNewKPI.selectPositiveChangeColor}
        className="md:col-span-2"
        inputType="preset"
        presets={presets}
        disabledKeys={[negativeChangeColor]}
        onChange={(value) =>
          handleChange({ name: "positive_change_color", value })
        }
      />

      <CustomColorPicker<CreateTrendingKPISchema> 
        control={control}
        name="negative_change_color"
        label={addNewKPI.selectNegativeChangeColor}
        className="md:col-span-2"
        inputType="preset"
        presets={presets}
        disabledKeys={[positiveChangeColor]}
        onChange={(value) =>
          handleChange({ name: "negative_change_color", value })
        }
      />

      <CustomColorPicker<CreateTrendingKPISchema>
        control={control}
        name="cached_trend_color"
        label={addNewKPITexts.selectCachedTrendColor}
        onChange={(value) =>
          handleChange({ name: "cached_trend_color", value })
        }
        className="md:col-span-2"
      />

      <CustomInput
        control={control}
        name="cache_refresh_interval_hours"
        label={addNewKPITexts.enterCacheRefreshInterval}
        onChange={(value) =>
          handleChange({
            name: "cache_refresh_interval_hours",
            value: value as string,
          })
        }
        className="md:col-span-2"
      />

      <CustomInput
        control={control}
        name="max_cached_trend_points"
        label={addNewKPITexts.enterMaxCachedTrendPoints}
        onChange={(value) =>
          handleChange({
            name: "max_cached_trend_points",
            value: value as string,
          })
        }
        className="md:col-span-2"
      />

      <IconPicker
        control={control}
        name="icon"
        label={addNewKPI.selectIcon}
        onChange={(value) => handleChange({ name: "icon", value })}
        className="md:col-span-2"
      />
    </form>
  );
}
