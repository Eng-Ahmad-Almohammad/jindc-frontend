"use client";

import { FooterPoliciesSchema, footerPoliciesSchema } from "@/schemas";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { MultilingualInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

export function FooterPoliciesPage() {
  const { locale } = useI18n();

  const { control, handleSubmit } = useForm<FooterPoliciesSchema>({
    resolver: zodResolver(footerPoliciesSchema()),
  });

  const {
    publishPolicy,
    accessPolicy,
    termsConditions,
    privacyPolicy,
    usagePolicy,
    portalBrief,
    disclaimer,
    rightToAccessInformation,
  } = locale.user.footer;

  const { buttons } = locale.common.global;

  const fields = [
    {
      name: "publishPolicy",
      label: publishPolicy,
    },
    {
      name: "accessPolicy",
      label: accessPolicy,
    },
    {
      name: "termsConditions",
      label: termsConditions,
    },
    {
      name: "privacyPolicy",
      label: privacyPolicy,
    },
    {
      name: "usagePolicy",
      label: usagePolicy,
    },
    {
      name: "portalBrief",
      label: portalBrief,
    },
    {
      name: "rightToAccessInformation",
      label: rightToAccessInformation,
    },
    {
      name: "disclaimer",
      label: disclaimer,
    },
  ];

  const onSubmit = () => {};

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-7 px-5"
    >
      {fields?.map(({ name, label }) => (
        <MultilingualInput
          key={name}
          control={control}
          nameAr={`${name}_ar`}
          nameEn={`${name}_en`}
          label={label}
          inputType="textarea"
          variant="bordered"
          isRequiredAr
          isRequiredEn
          withCounter
          textareaProps={{
            minRows: 10,
            maxRows: 10,
            minLength: 2,
            maxLength: 5000,
          }}
        />
      ))}

      <Button type="submit" color="primary" className="w-fit ms-auto">
        {buttons?.save}
      </Button>
    </form>
  );
}
