"use client";

import { MultilingualTextSchema, multilingualTextSchema } from "@/schemas";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { MultilingualInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

type FooterMultilingualTextFormProps = {
  label: string;
  keyName: string;
};

export function FooterMultilingualTextForm({
  label,
}: FooterMultilingualTextFormProps) {
  const { locale } = useI18n();

  const { control, handleSubmit } = useForm<MultilingualTextSchema>({
    resolver: zodResolver(multilingualTextSchema({})),
  });

  const { buttons } = locale.common.global;

  const onSubmit = () => {};

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <MultilingualInput
        control={control}
        nameAr="textAr"
        nameEn="textEn"
        label={label}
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
        endContent={
          <Button type="submit" color="primary" className="w-fit ms-auto">
            {buttons?.save}
          </Button>
        }
      />
    </form>
  );
}
