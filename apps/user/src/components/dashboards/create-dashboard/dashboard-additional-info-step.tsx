"use client";

import { CreateDashboardSchema, createDashboardSchema } from "@/schemas";
import { useDashboardStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { MultilingualInput } from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function DashboardAdditionalInfoStep() {
  const { locale } = useI18n();
  const {
    appendToDashboardDraft,
    dashboardDraft,
    setIsSafeToNavigate,
    removeFromDashboardDraft,
  } = useDashboardStore();

  const { control, watch } = useForm<CreateDashboardSchema>({
    mode: "all",
    resolver: zodResolver(createDashboardSchema()),
  });

  const { addNewDashboard } = locale.user.dashboards;

  const nameEn = watch("name_en");
  const nameAr = watch("name_ar");
  const descriptionEn = watch("description_en");
  const descriptionAr = watch("description_ar");

  useEffect(() => {
    if (dashboardDraft?.name_en && dashboardDraft?.name_ar) {
      setIsSafeToNavigate(true);
    } else {
      setIsSafeToNavigate(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dashboardDraft]);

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
        label={addNewDashboard.enterDashboardName}
        inputProps={{
          maxLength: 100,
        }}
        withCounter
        onChangeAr={(value) => {
          if (value) {
            appendToDashboardDraft({
              name_ar: value as string,
            });
          } else {
            removeFromDashboardDraft("name_ar");
          }
        }}
        onChangeEn={(value) => {
          if (value) {
            appendToDashboardDraft({
              name_en: value as string,
            });
          } else {
            removeFromDashboardDraft("name_en");
          }
        }}
      />

      <MultilingualInput
        control={control}
        inputType="textarea"
        nameAr="description_ar"
        nameEn="description_en"
        defaultValueAr={descriptionAr}
        defaultValueEn={descriptionEn}
        isRequiredAr
        isRequiredEn
        label={addNewDashboard.enterDashboardDescription}
        textareaProps={{
          maxLength: 500,
        }}
        withCounter
        onChangeAr={(value) => {
          if (value) {
            appendToDashboardDraft({
              description_ar: value as string,
            });
          } else {
            removeFromDashboardDraft("description_ar");
          }
        }}
        onChangeEn={(value) => {
          if (value) {
            appendToDashboardDraft({
              description_en: value as string,
            });
          } else {
            removeFromDashboardDraft("description_en");
          }
        }}
      />
    </section>
  );
}
