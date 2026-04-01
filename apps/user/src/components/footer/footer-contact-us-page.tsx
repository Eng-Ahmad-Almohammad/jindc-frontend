"use client";

import { isAuthorized } from "@/auth";
import { useUpdateContactUs } from "@/hooks";
import { useGetContactUs } from "@/hooks";
import { FooterContactUsSchema, footerContactUsSchema } from "@/schemas";
import { useAuthStore } from "@/stores";
import { Button, Spinner, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { ar, en, useI18n } from "@workspace/i18n";
import {
  CustomInput,
  CustomSelect,
  CustomTimeInput,
  MultilingualInput,
  UnauthorizedAlert,
} from "@workspace/ui";
import { isUpdateSubmitDisabled } from "@workspace/utils";
import React, { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";

type DayKey = keyof typeof en.common.global.days;

export function FooterContactUsPage() {
  const { locale, lang } = useI18n();
  const queryClient = useQueryClient();
  const { permissionsMatrix } = useAuthStore();

  const {
    address,
    phone,
    email,
    dayFrom,
    dayTo,
    timeFrom,
    timeTo,
    workingDays,
    workingHours,
  } = locale.user.footer;

  const { buttons } = locale.common.global;

  const { data: contactUsResponse, isPending } = useGetContactUs();
  const { mutateAsync: updateContactUs, isPending: isUpdating } =
    useUpdateContactUs();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    trigger,
    formState: { isDirty, isValid },
  } = useForm({
    mode: "all",
    resolver: zodResolver(footerContactUsSchema({ locale })),
    defaultValues: {
      dayFrom: Object.keys(locale.common.global.days)[0],
      dayTo: Object.keys(locale.common.global.days)[4],
    },
  });

  const timeFromValue = watch("timeFrom");
  const timeToValue = watch("timeTo");

  useEffect(() => {
    if (timeFromValue != null && timeToValue != null) {
      void trigger("timeTo");
    }
  }, [timeFromValue, timeToValue, trigger]);

  useEffect(() => {
    const contactUsInfo = contactUsResponse?.data?.[0];

    if (!contactUsInfo) return;

    const { working_days_en, working_days_ar, working_hours, ...data } =
      contactUsInfo;

    const daysEntries = Object.entries(locale.common.global.days);

    const [fromDayLabel, toDayLabel] = {
      en: working_days_en?.split(" - ").map((value) => value.trim()) ?? [],
      ar: working_days_ar?.split(" - ").map((value) => value.trim()) ?? [],
    }[lang];

    const defaultDayFrom = Object.keys(en.common.global.days)[0] as DayKey;
    const defaultDayTo = Object.keys(en.common.global.days)[4] as DayKey;

    const fromDayEntry = daysEntries.find(
      ([, label]) => label === fromDayLabel,
    );

    const toDayEntry = daysEntries.find(([, label]) => label === toDayLabel);

    const [fromTime, toTime] =
      working_hours?.split(" - ").map((value) => value.trim()) ?? [];

    const parseTime = (time?: string) => {
      if (!time) return { hour: 0, minute: 0 };
      const [hour, minute] = time.split(":").map(Number);
      return {
        hour: Number.isNaN(hour) ? 0 : hour,
        minute: Number.isNaN(minute) ? 0 : minute,
      };
    };

    reset({
      ...data,
      dayFrom: (fromDayEntry?.[0] ?? defaultDayFrom) as DayKey,
      dayTo: (toDayEntry?.[0] ?? defaultDayTo) as DayKey,
      timeFrom: parseTime(fromTime),
      timeTo: parseTime(toTime),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contactUsResponse]);

  const { canEditContactUs } = useMemo(
    () => ({
      canEditContactUs: isAuthorized({
        permissions: ["cms.contactus.write_contactus"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  const onSubmit = async (data: FooterContactUsSchema) => {
    const formatTime = (time: { hour: number; minute: number }) =>
      `${time.hour.toString().padStart(2, "0")}:${time.minute
        .toString()
        .padStart(2, "0")}`;

    const timeFromValue = formatTime(data?.timeFrom ?? { hour: 0, minute: 0 });
    const timeToValue = formatTime(data?.timeTo ?? { hour: 0, minute: 0 });

    const englishDays = en.common.global.days;
    const arabicDays = ar.common.global.days;

    const workingDaysEn = `${englishDays[data.dayFrom as DayKey]} - ${
      englishDays[data.dayTo as DayKey]
    }`;
    const workingDaysAr = `${arabicDays[data.dayFrom as DayKey]} - ${
      arabicDays[data.dayTo as DayKey]
    }`;

    const response = await updateContactUs({
      data: {
        ...data,
        working_days_en: workingDaysEn,
        working_days_ar: workingDaysAr,
        working_hours: `${timeFromValue} - ${timeToValue}`,
      },
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      queryClient.invalidateQueries({
        queryKey: ["GetContactUs"],
      });
    }
  };

  if (isPending) {
    return <Spinner color="primary" size="lg" className="mx-auto my-20" />;
  }

  if (!canEditContactUs) {
    return <UnauthorizedAlert />;
  }

  const saveDisabled = isUpdateSubmitDisabled({
    isEditMode: true,
    hasUnsavedChanges: isDirty,
    isValid,
    isPending: isUpdating,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid md:grid-cols-2 gap-7 px-10"
    >
      <MultilingualInput
        control={control}
        nameAr="address_ar"
        nameEn="address_en"
        label={address}
        inputType="input"
        className="col-span-full"
        isRequiredAr
        isRequiredEn
      />

      <CustomInput
        control={control}
        name="phone_number"
        label={phone}
        placeholder={phone}
        dir="ltr"
      />

      <CustomInput
        control={control}
        name="email"
        label={email}
        placeholder={email}
        dir="ltr"
      />

      <div className="grid grid-cols-2 gap-3 col-span-full">
        <p className="font-bold col-span-full">{workingDays}:</p>

        <CustomSelect
          control={control}
          name="dayFrom"
          label={dayFrom}
          options={Object.entries(locale.common.global.days).map(
            ([id, label]) => ({
              id,
              label,
            }),
          )}
        />

        <CustomSelect
          control={control}
          name="dayTo"
          label={dayTo}
          options={Object.entries(locale.common.global.days).map(
            ([id, label]) => ({
              id,
              label,
            }),
          )}
        />
      </div>

      <div className="flex flex-col gap-3 col-span-full">
        <p className="font-bold">{workingHours}:</p>

        <div dir="ltr" className="grid grid-cols-2 gap-3">
          <CustomTimeInput
            control={control}
            name="timeTo"
            label={timeTo}
            dir="ltr"
            classNames={{
              label: "font-bold text-end",
            }}
          />

          <CustomTimeInput
            control={control}
            name="timeFrom"
            label={timeFrom}
            dir="ltr"
            classNames={{
              label: "font-bold text-end",
            }}
          />
        </div>
      </div>

      <Button
        type="submit"
        color="primary"
        className="w-fit mt-10 ms-auto col-span-full"
        isLoading={isUpdating}
        isDisabled={saveDisabled}
      >
        {buttons?.save}
      </Button>
    </form>
  );
}
