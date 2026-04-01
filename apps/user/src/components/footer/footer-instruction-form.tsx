"use client";

import { isAuthorized } from "@/auth";
import { useUpdateInstructions } from "@/hooks";
import { FooterInstructionSchema, footerInstructionSchema } from "@/schemas";
import { useAuthStore } from "@/stores";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { Instruction } from "@workspace/types";
import { FeatureBlockedMessage, MultilingualInput } from "@workspace/ui";
import { isUpdateSubmitDisabled } from "@workspace/utils";
import React, { useEffect, useMemo } from "react";
import { Control, useForm } from "react-hook-form";

type FooterInstructionFormProps = {
  instruction?: Instruction | null;
  feature?: string;
};

export function FooterInstructionForm({
  instruction,
  feature,
}: FooterInstructionFormProps) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const { permissionsMatrix } = useAuthStore();

  const { mutateAsync: updateInstruction, isPending: isUpdating } =
    useUpdateInstructions();

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isValid },
  } = useForm({
    mode: "all",
    resolver: zodResolver(footerInstructionSchema({ locale })),
    defaultValues: {
      text_ar: "",
      text_en: "",
    },
  });

  useEffect(() => {
    if (!instruction) return;
    reset({
      text_ar: instruction.text_ar ?? "",
      text_en: instruction.text_en ?? "",
    });
  }, [instruction, reset]);

  const { buttons } = locale.common.global;

  const canWriteServiceInstruction = useMemo(
    () =>
      isAuthorized({
        permissions: ["cms.serviceinstruction.write_serviceinstruction"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const onSubmit = async (data: FooterInstructionSchema) => {
    const response = await updateInstruction({
      id: instruction?.id || "",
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

  if (!canWriteServiceInstruction) {
    return <FeatureBlockedMessage feature={feature || ""} />;
  }

  const saveDisabled = isUpdateSubmitDisabled({
    isEditMode: true,
    hasUnsavedChanges: isDirty,
    isValid,
    isPending: isUpdating,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <MultilingualInput
        control={control as Control<FooterInstructionSchema>}
        nameAr="text_ar"
        nameEn="text_en"
        label={
          instruction?.service
            ? {
                transfer_to_researcher: locale.web.footer.transToSearch,
                statistical_data_request: locale.web.footer.serviceDataRequest,
              }[instruction?.service]
            : ""
        }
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
        endContent={
          <Button
            type="submit"
            size="sm"
            color="primary"
            className="w-fit ms-auto"
            isDisabled={saveDisabled}
            isLoading={isUpdating}
          >
            {buttons?.save}
          </Button>
        }
      />
    </form>
  );
}
