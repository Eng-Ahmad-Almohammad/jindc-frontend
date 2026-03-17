"use client";

import {
  useGetPublicDirectorates,
  useRequestStatisticalData,
} from "@/hooks";
import {
  StatisticalDataRequestReason,
  StatisticalDataRequestSchema,
  statisticalDataRequestSchema,
} from "@/schemas";
import { useStatisticalDataRequestDraftStore } from "@/stores";
import { addToast } from "@heroui/react";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Directorate, SelectOption } from "@workspace/types";
import { CustomCheckbox, CustomDropdown, CustomTextarea } from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

type StatisticalDataRequestFormProps = {
  previous?: string;
  cancel?: string;
  onPrevious?: () => void;
  onCancel?: () => void;
};

export function StatisticalDataRequestForm({
  previous,
  cancel,
  onPrevious,
  onCancel,
}: StatisticalDataRequestFormProps) {
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const { form, toast } = locale.web.applications.statisticalDataRequest;

  const { draft, setDraft, clearDraft, isHydrated } =
    useStatisticalDataRequestDraftStore();

  const { data: directoratesData } = useGetPublicDirectorates();

  const { control, watch, reset, getValues } =
    useForm<StatisticalDataRequestSchema>({
      mode: "all",
      resolver: zodResolver(
        statisticalDataRequestSchema({
          errorMessages: form.errorMessages,
        }),
      ),
      defaultValues: {
        details: draft.details ?? "",
        reason: draft.reason ?? "",
        directorate: draft.directorate ?? "",
        terms_accepted: draft.terms_accepted ?? false,
      },
    });

  const formValues = watch();

  useEffect(() => {
    if (isHydrated && Object.keys(draft).length > 0) {
      reset({
        details: draft.details ?? "",
        reason: draft.reason ?? "",
        directorate: draft.directorate ?? "",
        terms_accepted: draft.terms_accepted ?? false,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      setDraft({
        details: formValues.details,
        reason: formValues.reason,
        directorate: formValues.directorate,
        terms_accepted: formValues.terms_accepted,
      });
    }
  }, [
    formValues.details,
    formValues.reason,
    formValues.directorate,
    formValues.terms_accepted,
    isHydrated,
    setDraft,
  ]);

  const { mutateAsync: submitRequest, isPending } =
    useRequestStatisticalData();

  const reasonOptions: SelectOption[] = [
    { id: StatisticalDataRequestReason.RESEARCH, label: form.reasonOptions.research },
    { id: StatisticalDataRequestReason.MEDIA, label: form.reasonOptions.media },
    { id: StatisticalDataRequestReason.GOVERNMENT, label: form.reasonOptions.government },
    { id: StatisticalDataRequestReason.PERSONAL, label: form.reasonOptions.personal },
    { id: StatisticalDataRequestReason.OTHER, label: form.reasonOptions.other },
  ];

  const directoratesList = (directoratesData?.data || []) as Directorate[];
  const directorateOptions: SelectOption[] = directoratesList
    .filter((d) => d.is_active !== false)
    .map((d) => ({
      id: d.id || "",
      label: localize({ lang, key: "name", object: d }) || "",
    }));

  const onSubmit = async () => {
    const data = getValues();
    const response = await submitRequest({ data });

    if (response?.success) {
      clearDraft();
      addToast({ title: toast.success, color: "success" });
      push({ href: WebRoutes.MY_APPLICATIONS_PAGE });
    } else {
      addToast({
        title: response?.message || toast.error,
        color: "danger",
      });
    }
  };

  const handleCancel = () => {
    clearDraft();
    onCancel?.();
  };

  const showStepButtons = previous && cancel && onPrevious && onCancel;

  return (
    <form className="flex flex-col gap-6">
      <CustomTextarea
        control={control}
        name="details"
        label={form.details}
        placeholder={form.detailsPlaceholder}
        minRows={4}
        isRequired
      />

      <CustomDropdown
        control={control}
        name="reason"
        label={form.reason}
        placeholder={form.reasonPlaceholder}
        options={reasonOptions}
        isRequired
      />

      <CustomDropdown
        control={control}
        name="directorate"
        label={form.directorate}
        placeholder={form.directoratePlaceholder}
        options={directorateOptions}
        isRequired
      />

      <CustomCheckbox control={control} name="terms_accepted">
        {form.confirmation}
      </CustomCheckbox>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {showStepButtons && (
            <>
              <Button type="button" variant="bordered" onPress={onPrevious}>
                {previous}
              </Button>
              <Button
                type="button"
                variant="bordered"
                color="danger"
                onPress={handleCancel}
              >
                {cancel}
              </Button>
            </>
          )}
        </div>

        <Button
          type="button"
          onPress={onSubmit}
          color="primary"
          isLoading={isPending}
          isDisabled={isPending}
        >
          {form.submit}
        </Button>
      </div>
    </form>
  );
}
