"use client";

import { MultilingualTextSchema, multilingualTextSchema } from "@/schemas";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { useI18n } from "@workspace/i18n";
import { Instruction } from "@workspace/types";
import { MultilingualInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

type FooterMultilingualTextFormProps<T> = {
  label: string;
  instruction: Instruction;
  isUpdating?: boolean;
  updateFn: (data: {
    id: string;
    data: MultilingualTextSchema;
  }) => Promise<CustomResponse<T>>;
};

export function FooterMultilingualTextForm<T>({
  label,
  instruction,
  isUpdating = false,
  updateFn,
}: FooterMultilingualTextFormProps<T>) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();

  const { control, handleSubmit } = useForm<MultilingualTextSchema>({
    resolver: zodResolver(multilingualTextSchema({})),
    defaultValues: {
      text_ar: instruction?.text_ar,
      text_en: instruction?.text_en,
    },
  });

  const { buttons } = locale.common.global;

  const onSubmit = async (data: MultilingualTextSchema) => {
    const response = await updateFn({
      id: instruction.id,
      data,
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    setTimeout(() => {
      queryClient.invalidateQueries({
        queryKey: ["GetInstructions"],
      });
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <MultilingualInput
        control={control}
        nameAr="text_ar"
        nameEn="text_en"
        label={label}
        variant="bordered"
        inputType="textarea"
        defaultValueAr={instruction?.text_ar}
        defaultValueEn={instruction?.text_en}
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
        isDisabled={isUpdating}
        endContent={
          <Button type="submit" color="primary" className="w-fit ms-auto">
            {buttons?.save}
          </Button>
        }
      />
    </form>
  );
}
