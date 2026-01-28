"use client";

import { footerContactUsSchema } from "@/schemas";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import {
  CustomInput,
  CustomSelect,
  CustomTimeInput,
  MultilingualInput,
} from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

export function FooterContactUsPage() {
  const { locale } = useI18n();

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

  const { control, handleSubmit } = useForm({
    resolver: zodResolver(footerContactUsSchema({ locale })),
    defaultValues: {
      dayFrom: Object.keys(locale.common.global.days)[0],
      dayTo: Object.keys(locale.common.global.days)[4],
    },
  });

  const onSubmit = () => {};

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
        defaultSelectedKeys={["lang"]}
        className="col-span-full"
        isRequiredAr
        isRequiredEn
        withAccordion={false}
      />

      <CustomInput
        control={control}
        name="phone"
        label={phone}
        placeholder={phone}
      />

      <CustomInput
        control={control}
        name="email"
        label={email}
        placeholder={email}
      />

      <div className="grid grid-cols-2 gap-3">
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

      <div className="flex flex-col gap-3">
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
        className="w-fit ms-auto col-span-full"
      >
        {buttons?.save}
      </Button>
    </form>
  );
}
