"use client";

import { useDashboardStore } from "@/stores";
import { useI18n } from "@workspace/i18n";
import { CustomInput } from "@workspace/ui";
import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";

type FloreshFormValues = {
  floresh_empeded_url: string;
};

export function FloreshEmpededUrlStep() {
  const hasAppliedDraftRef = useRef(false);
  const { locale } = useI18n();
  const {
    appendToDashboardDraft,
    removeFromDashboardDraft,
    dashboardDraft,
    setIsSafeToNavigate,
  } = useDashboardStore();

  const addNewDashboard = locale.user.dashboards
    .addNewDashboard as typeof locale.user.dashboards.addNewDashboard & {
    enterFloreshUrl: string;
  };

  const { control, watch, setValue } = useForm<FloreshFormValues>({
    mode: "all",
    defaultValues: {
      floresh_empeded_url: "",
    },
  });

  const floreshUrl = watch("floresh_empeded_url");

  useEffect(() => {
    if (!hasAppliedDraftRef.current && dashboardDraft?.floresh_empeded_url) {
      hasAppliedDraftRef.current = true;
      setValue("floresh_empeded_url", dashboardDraft.floresh_empeded_url);
    }
  }, [dashboardDraft?.floresh_empeded_url, setValue]);

  useEffect(() => {
    const hasUrl = Boolean(floreshUrl?.trim());
    setIsSafeToNavigate(hasUrl);
  }, [floreshUrl, setIsSafeToNavigate]);

  return (
    <section className="mt-5 flex flex-col gap-5">
      <CustomInput<FloreshFormValues>
        control={control}
        name="floresh_empeded_url"
        label={addNewDashboard.enterFloreshUrl}
        placeholder="<div>...</div>"
        dir="ltr"
        onChange={(value) => {
          const trimmedValue = value?.trim();

          if (trimmedValue) {
            appendToDashboardDraft({
              floresh_empeded_url: trimmedValue,
            });
          } else {
            removeFromDashboardDraft("floresh_empeded_url");
          }
        }}
      />
    </section>
  );
}
