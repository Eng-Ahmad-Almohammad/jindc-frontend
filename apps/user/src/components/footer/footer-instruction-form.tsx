"use client";

import { useUpdateInstructions } from "@/hooks";
import { FooterInstructionSchema, footerInstructionSchema } from "@/schemas";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { localize, useI18n } from "@workspace/i18n";
import { Instruction } from "@workspace/types";
import { MultilingualInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

type FooterInstructionFormProps = {
  instruction: Instruction;
};

export function FooterInstructionForm({
  instruction,
}: FooterInstructionFormProps) {
  const { locale, lang } = useI18n();
  const queryClient = useQueryClient();

  const { mutateAsync: updateInstruction, isPending: isUpdating } =
    useUpdateInstructions();

  const { control, handleSubmit } = useForm<FooterInstructionSchema>({
    resolver: zodResolver(footerInstructionSchema({ locale })),
    defaultValues: instruction,
  });

  const { buttons } = locale.common.global;

  const onSubmit = async (data: FooterInstructionSchema) => {
    const response = await updateInstruction({
      id: instruction?.id,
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
        label={
          localize({
            object: instruction,
            key: "text",
            lang,
          }) || ""
        }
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
          <Button
            type="submit"
            size="sm"
            color="primary"
            className="w-fit ms-auto"
            isDisabled={isUpdating}
            isLoading={isUpdating}
          >
            {buttons?.save}
          </Button>
        }
      />
    </form>
  );
}
