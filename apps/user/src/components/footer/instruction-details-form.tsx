"use client";

import { useUpdateInstructions } from "@/hooks";
import { MultilingualTextSchema, multilingualTextSchema } from "@/schemas";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { Instruction } from "@workspace/types";
import { MultilingualInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

type FooterMultilingualTextFormProps = {
  label: string;
  instruction: Instruction;
};

export function FooterMultilingualTextForm({
  label,
  instruction,
}: FooterMultilingualTextFormProps) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();

  const { mutateAsync: updateInstruction, isPending: isUpdating } =
    useUpdateInstructions();

  const { control, handleSubmit } = useForm<MultilingualTextSchema>({
    resolver: zodResolver(multilingualTextSchema({})),
    defaultValues: {
      textAr: instruction?.text_ar,
      textEn: instruction?.text_en,
    },
  });

  const { buttons } = locale.common.global;

  const onSubmit = async (data: MultilingualTextSchema) => {
    const response = await updateInstruction({
      instructionId: instruction.id,
      data: {
        textAr: data.textAr,
        textEn: data.textEn,
      },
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
        nameAr="textAr"
        nameEn="textEn"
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
