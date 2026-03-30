"use client";

import { useCreateDepartment, useUpdateDepartment } from "@/hooks";
import { DepartmentFormSchema, departmentFormSchema } from "@/schemas";
import {
  Button,
  Divider,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalProps,
  Switch,
  addToast,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { Department } from "@workspace/types";
import { MultilingualInput } from "@workspace/ui";
import { isUpdateSubmitDisabled } from "@workspace/utils";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

export function DepartmentFormModal({
  department,
  directorateId,
  action,
  ...props
}: Omit<ModalProps, "children"> & {
  department?: Department | null;
  directorateId: string;
  action: "create" | "update";
}) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const { mutateAsync: createDepartment, isPending: isCreating } =
    useCreateDepartment();
  const { mutateAsync: updateDepartment, isPending: isUpdating } =
    useUpdateDepartment();

  const defaultValues: DepartmentFormSchema = {
    directorate: directorateId,
    name_ar: "",
    name_en: "",
    is_active: true,
  };

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { isDirty, isValid },
  } = useForm({
    mode: "all",
    resolver: zodResolver(departmentFormSchema({ locale })),
    defaultValues: { ...defaultValues, directorate: directorateId },
  });

  const { buttons } = locale.common.global;
  const { createDepartment: createLabel, updateDepartment: updateLabel } =
    locale.user.organization;
  const { form } = locale.user.organization;

  useEffect(() => {
    setValue("directorate", directorateId);
  }, [directorateId, setValue]);

  useEffect(() => {
    if (props.isOpen && department && action === "update") {
      reset({
        directorate: directorateId,
        name_ar: department.name_ar ?? "",
        name_en: department.name_en ?? "",
        is_active: department.is_active ?? true,
      });
    }
    if (props.isOpen && action === "create") {
      reset({ ...defaultValues, directorate: directorateId });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.isOpen, department, action, directorateId]);

  const onSubmit = async (data: DepartmentFormSchema) => {
    let response;

    if (action === "create") {
      response = await createDepartment({ data });
    } else {
      response = await updateDepartment({
        departmentId: department?.id ?? "",
        data,
      });
    }

    if (response?.success) {
      props.onClose?.();
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["GetDepartments"] });
        queryClient.invalidateQueries({
          queryKey: ["GetDepartmentDetails", department?.id],
        });
      }, 500);
    }

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });
  };

  const isSubmitting = action === "create" ? isCreating : isUpdating;

  const saveDisabled = isUpdateSubmitDisabled({
    isEditMode: action === "update",
    hasUnsavedChanges: isDirty,
    isValid,
    isPending: isSubmitting,
  });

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

          <Controller
            control={control}
            name="is_active"
            render={({ field: { value, onChange } }) => (
              <div className="flex items-center gap-2">
                <Switch
                  isSelected={value}
                  onValueChange={onChange}
                  isDisabled={isSubmitting}
                />
                <span className="text-sm text-default-500">
                  {value ? form.isActive : form.inactive}
                </span>
              </div>
            )}
          />
        </ModalBody>

        <ModalFooter>
          <Button
            isLoading={isSubmitting}
            type="submit"
            size="sm"
            color="primary"
            isDisabled={saveDisabled}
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
