"use client";

import { CreateTrendingKPISchema, createTrendingKPISchema } from "@/schemas";
import { useTrendingKPIsStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { MultilingualInput } from "@workspace/ui";
import React, { useCallback, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";

export function TrendingKpiNameDescriptionStep() {
  const { locale } = useI18n();

  const {
    trendingKpiDraft,
    appendToTrendingKpiDraft,
    setIsSafeToNavigate,
    removeFromTrendingKpiDraft,
    isHydrated,
  } = useTrendingKPIsStore();

  const { control, reset } = useForm<CreateTrendingKPISchema>({
    mode: "all",
    resolver: zodResolver(createTrendingKPISchema({ locale })),
  });
  const isInitializedFromDraftRef = useRef(false);

  const { addNewKPI } = locale.user.kpis;
  const updateTrendingKPI = locale.user.kpis?.updateTrendingKPI;

  useEffect(() => {
    if (!isHydrated || isInitializedFromDraftRef.current) return;

    const hasDraftValues =
      trendingKpiDraft &&
      Object.values(trendingKpiDraft).some(
        (value) => value !== undefined && value !== null && value !== "",
      );

    if (!hasDraftValues) return;

    reset(
      trendingKpiDraft as Partial<CreateTrendingKPISchema> as CreateTrendingKPISchema,
    );
    isInitializedFromDraftRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHydrated, trendingKpiDraft]);

  useEffect(() => {
    if (
      trendingKpiDraft?.name_en &&
      trendingKpiDraft?.name_ar &&
      trendingKpiDraft?.description_en &&
      trendingKpiDraft?.description_ar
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
        appendToTrendingKpiDraft({ [name]: value });
      } else {
        removeFromTrendingKpiDraft(name);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
        onChangeAr={(value) => handleChange({ name: "name_ar", value })}
        onChangeEn={(value) => handleChange({ name: "name_en", value })}
      />

      <MultilingualInput
        inputType="textarea"
        control={control}
        nameAr="description_ar"
        nameEn="description_en"
        isRequiredAr
        isRequiredEn
        label={
          updateTrendingKPI?.enterDescription ||
          locale.user.kpis.updateKPI.enterDescription
        }
        onChangeAr={(value) => handleChange({ name: "description_ar", value })}
        onChangeEn={(value) => handleChange({ name: "description_en", value })}
      />
    </form>
  );
}
