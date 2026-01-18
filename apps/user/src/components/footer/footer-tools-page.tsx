"use client";

import { FaqInput } from "@/components";
import { FooterToolsSchema, footerToolsSchema } from "@/schemas";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { MultilingualInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

export function FooterToolsPage() {
  const { locale } = useI18n();

  const { control, setValue, handleSubmit, watch } = useForm<FooterToolsSchema>(
    {
      resolver: zodResolver(footerToolsSchema()),
    },
  );

  const {
    generalInstructionsForStatisticalDataRequest,
    generalInstructionsForTransferToResearcher,
    assistance,
  } = locale.user.footer;
  const { buttons } = locale.common.global;

  const values = watch();

  const onSubmit = () => {};

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-7 px-5"
    >
      <MultilingualInput
        control={control}
        nameAr="generalInstructionsForStatisticalDataRequest_ar"
        nameEn="generalInstructionsForStatisticalDataRequest_en"
        label={generalInstructionsForStatisticalDataRequest}
        variant="bordered"
        inputType="textarea"
        isRequiredAr
        isRequiredEn
        withCounter
        titleClassNames="font-bold text-gray-500"
        textareaProps={{
          minRows: 10,
          maxRows: 10,
          minLength: 2,
          maxLength: 5000,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="generalInstructionsForTransferToResearcher_ar"
        nameEn="generalInstructionsForTransferToResearcher_en"
        label={generalInstructionsForTransferToResearcher}
        variant="bordered"
        inputType="textarea"
        isRequiredAr
        isRequiredEn
        withCounter
        titleClassNames="font-bold text-gray-500"
        textareaProps={{
          minRows: 10,
          maxRows: 10,
          minLength: 2,
          maxLength: 5000,
        }}
      />

      <MultilingualInput
        control={control}
        nameAr="assistance_ar"
        nameEn="assistance_en"
        label={assistance}
        variant="bordered"
        inputType="textarea"
        isRequiredAr
        isRequiredEn
        withCounter
        titleClassNames="font-bold text-gray-500"
        textareaProps={{
          minRows: 10,
          maxRows: 10,
          minLength: 2,
          maxLength: 5000,
        }}
      />

      <FaqInput
        watch={watch}
        control={control}
        faqs={values?.faqs || []}
        setValue={setValue}
      />

      <Button type="submit" color="primary" className="w-fit ms-auto">
        {buttons?.save}
      </Button>
    </form>
  );
}
