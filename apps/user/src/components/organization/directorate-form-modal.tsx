"use client";

import { useCreateDirectorate, useUpdateDirectorate } from "@/hooks";
import { DirectorateFormSchema, directorateFormSchema } from "@/schemas";
import {
  Button,
  Divider,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalProps,
  addToast,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { Directorate } from "@workspace/types";
import { CustomCheckbox, MultilingualInput } from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

type DirectorateFormModalProps = Omit<ModalProps, "children"> & {
  directorate?: Directorate | null;
  action: "create" | "update";
};

const defaultValues: DirectorateFormSchema = {
  name_ar: "",
  name_en: "",
  is_active: true,
};

export function DirectorateFormModal({
  directorate,
  action,
  ...props
}: DirectorateFormModalProps) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const { mutateAsync: createDirectorate, isPending: isCreating } =
    useCreateDirectorate();
  const { mutateAsync: updateDirectorate, isPending: isUpdating } =
    useUpdateDirectorate();

  const { control, handleSubmit, reset } = useForm({
    mode: "all",
    resolver: zodResolver(directorateFormSchema({ locale })),
    defaultValues,
  });

  const { buttons } = locale.common.global;
  const { createDirectorate: createLabel, updateDirectorate: updateLabel } =
    locale.user.organization;
  const { form } = locale.user.organization;

  useEffect(() => {
    if (props.isOpen && directorate && action === "update") {
      reset({
        name_ar: directorate.name_ar ?? "",
        name_en: directorate.name_en ?? "",
        is_active: directorate.is_active ?? true,
      });
    }
    if (props.isOpen && action === "create") {
      reset(defaultValues);
    }
  }, [props.isOpen, directorate, action, reset]);

  const onSubmit = async (data: DirectorateFormSchema) => {
    let response;

    if (action === "create") {
      response = await createDirectorate({ data });
    } else {
      response = await updateDirectorate({
        directorateId: directorate?.id ?? "",
        data,
      });
    }

    if (response?.success) {
      props.onClose?.();
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["GetDirectorates"] });
        queryClient.invalidateQueries({
          queryKey: ["GetDirectorateDetails", directorate?.id],
        });
      }, 500);
    }

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });
  };

  const isSubmitting = action === "create" ? isCreating : isUpdating;

  return (
    <Modal size="2xl" placement="center" isDismissable={false} {...props}>
      <ModalContent
        as="form"
        onSubmit={handleSubmit(onSubmit)}
        className="px-4 py-2"
      >
        <ModalHeader>
          {action === "create" ? createLabel : updateLabel}
        </ModalHeader>

        <Divider />

        <ModalBody className="flex flex-col gap-3 overflow-y-scroll max-h-[60vh]">
          <MultilingualInput
            control={control}
            nameAr="name_ar"
            nameEn="name_en"
            label={form.name}
            inputType="input"
            isRequiredAr
            isRequiredEn
            inputProps={{ maxLength: 255 }}
            withCounter
          />

          <CustomCheckbox
            control={control}
            name="is_active"
            isDisabled={isSubmitting}
          >
            {form.isActive}
          </CustomCheckbox>
        </ModalBody>

        <ModalFooter>
          <Button
            isLoading={isSubmitting}
            type="submit"
            size="sm"
            color="primary"
          >
            {buttons?.save}
          </Button>

          <Button
            isDisabled={isSubmitting}
            type="button"
            size="sm"
            color="danger"
            variant="ghost"
            onPress={() => props?.onClose?.()}
          >
            {buttons?.cancel}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
