"use client";

import { CreateDashboardSchema } from "@/schemas";
import { useDashboardStore } from "@/stores";
import { useI18n } from "@workspace/i18n";
import { CustomTextarea } from "@workspace/ui";
import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";

type FloreshFormValues = {
  floresh_empeded_url_en: string;
  floresh_empeded_url_ar: string;
};

type DraftWithLegacyFloresh = Partial<CreateDashboardSchema> & {
  floresh_empeded_url?: string;
};

export function FloreshEmpededUrlStep() {
  const hasAppliedDraftRef = useRef(false);
  const { locale } = useI18n();
  const {
    appendToDashboardDraft,
    removeFromDashboardDraft,
    dashboardDraft,
    setIsSafeToNavigate,
    isHydrated,
  } = useDashboardStore();

  const addNewDashboard = locale.user.dashboards
    .addNewDashboard as typeof locale.user.dashboards.addNewDashboard & {
    enterFloreshUrlEn: string;
    enterFloreshUrlAr: string;
  };

  const { control, watch, setValue } = useForm<FloreshFormValues>({
    mode: "all",
    defaultValues: {
      floresh_empeded_url_en: "",
      floresh_empeded_url_ar: "",
    },
  });

  const floreshUrlEn = watch("floresh_empeded_url_en");
  const floreshUrlAr = watch("floresh_empeded_url_ar");

  const skipDraftSyncRef = useRef(true);

  useEffect(() => {
    if (!isHydrated || hasAppliedDraftRef.current) {
      return;
    }

    const draft = dashboardDraft as DraftWithLegacyFloresh | undefined;
    const legacy = draft?.floresh_empeded_url;

    if (draft?.floresh_empeded_url_en || draft?.floresh_empeded_url_ar) {
      hasAppliedDraftRef.current = true;
      setValue(
        "floresh_empeded_url_en",
        draft.floresh_empeded_url_en ?? "",
      );
      setValue(
        "floresh_empeded_url_ar",
        draft.floresh_empeded_url_ar ?? "",
      );
      return;
    }

    if (legacy) {
      hasAppliedDraftRef.current = true;
      setValue("floresh_empeded_url_en", legacy);
      setValue("floresh_empeded_url_ar", legacy);
      appendToDashboardDraft({
        floresh_empeded_url_en: legacy,
        floresh_empeded_url_ar: legacy,
      });
      removeFromDashboardDraft("floresh_empeded_url");
    }
  }, [
    appendToDashboardDraft,
    dashboardDraft,
    isHydrated,
    removeFromDashboardDraft,
    setValue,
  ]);

  useEffect(() => {
    if (skipDraftSyncRef.current) {
      skipDraftSyncRef.current = false;
      return;
    }

    const trimmedEn = floreshUrlEn?.trim();
    const trimmedAr = floreshUrlAr?.trim();

    if (trimmedEn) {
      appendToDashboardDraft({ floresh_empeded_url_en: trimmedEn });
    } else {
      removeFromDashboardDraft("floresh_empeded_url_en");
    }

    if (trimmedAr) {
      appendToDashboardDraft({ floresh_empeded_url_ar: trimmedAr });
    } else {
      removeFromDashboardDraft("floresh_empeded_url_ar");
    }
  }, [
    appendToDashboardDraft,
    floreshUrlAr,
    floreshUrlEn,
    removeFromDashboardDraft,
  ]);

  useEffect(() => {
    const hasBoth =
      Boolean(floreshUrlEn?.trim()) && Boolean(floreshUrlAr?.trim());
    setIsSafeToNavigate(hasBoth);
  }, [floreshUrlAr, floreshUrlEn, setIsSafeToNavigate]);

  return (
    <section className="mt-5 flex flex-col gap-5">
      <CustomTextarea<FloreshFormValues>
        control={control}
        name="floresh_empeded_url_en"
        label={addNewDashboard.enterFloreshUrlEn}
        placeholder="<div>...</div>"
        dir="ltr"
        minRows={4}
        isRequired
      />
      <CustomTextarea<FloreshFormValues>
        control={control}
        name="floresh_empeded_url_ar"
        label={addNewDashboard.enterFloreshUrlAr}
        placeholder="<div>...</div>"
        dir="rtl"
        minRows={4}
        isRequired
      />
    </section>
  );
}
