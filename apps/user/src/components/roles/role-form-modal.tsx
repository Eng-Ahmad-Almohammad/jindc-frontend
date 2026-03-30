"use client";

import { useCreateRole, useUpdateRole } from "@/hooks";
import { RoleFormSchema, roleFormSchema } from "@/schemas";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  addToast,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { useI18n } from "@workspace/i18n";
import { Role } from "@workspace/types";
import {
  CustomCheckbox,
  CustomTextarea,
  MultilingualInput,
} from "@workspace/ui";
import { isUpdateSubmitDisabled } from "@workspace/utils";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

type RoleFormModalProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  role?: Role | null;
  action: "create" | "update";
};

export function RoleFormModal({
  isOpen,
  onOpenChange,
  role,
  action,
}: RoleFormModalProps) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const { mutateAsync: createRole, isPending: isCreating } = useCreateRole();
  const { mutateAsync: updateRole, isPending: isUpdating } = useUpdateRole();
  const { roleFormModal } = locale.user.usersSettings.rolesSettings;
  const { buttons } = locale.common.global;

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isValid },
  } = useForm({
    mode: "all",
    resolver: zodResolver(roleFormSchema({ locale })),
    defaultValues: {
      name: "",
      name_ar: "",
      description: "",
      is_protected: false,
      is_active: true,
      one_user_only: false,
    },
  });

  useEffect(() => {
    if (isOpen && role && action === "update") {
      reset({
        ...role,
        is_protected: role.is_protected ?? false,
        is_active: role.is_active ?? true,
        one_user_only: role.one_user_only ?? false,
      });
    }

    if (isOpen && action === "create") {
      reset({
        name: "",
        name_ar: "",
        description: "",
        is_protected: false,
        is_active: true,
        one_user_only: false,
      });
    }
  }, [isOpen, role, action, reset]);

  const onSubmit = async (data: RoleFormSchema) => {
    let response: CustomResponse<Role> | null = null;

    if (action === "create") {
      response = await createRole({
        data,
      });
    } else {
      response = await updateRole({
        roleId: role?.id ?? "",
        data,
      });
    }

    if (response?.success) {
      onOpenChange(false);

      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["GetRoles"] });
        queryClient.invalidateQueries({
          queryKey: ["GetRoleDetails", role?.id],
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

  const handleFormKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Enter") return;

    const target = e.target as HTMLElement;
    const tagName = target.tagName;
    const type = (target as HTMLInputElement).type;

    if (tagName === "TEXTAREA") {
      e.preventDefault();
    } else if (tagName === "INPUT" && type !== "submit" && type !== "button") {
      e.preventDefault();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      placement="center"
      isDismissable={false}
      hideCloseButton
      size="2xl"
    >
      <ModalContent
        className="w-full h-fit"
        as="form"
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={handleFormKeyDown}
      >
        <ModalHeader>
          {action === "create"
            ? roleFormModal.createTitle
            : roleFormModal.editTitle}
        </ModalHeader>

        <ModalBody className="flex flex-col gap-4">
          <MultilingualInput
            control={control}
            nameAr="name_ar"
            nameEn="name"
            label={roleFormModal.name}
            isRequiredAr
            isRequiredEn
            inputType="input"
            inputProps={{
              maxLength: 255,
            }}
            withCounter
          />

          <CustomTextarea
            control={control}
            name="description"
            label={roleFormModal.description}
            minRows={5}
            isDisabled={isSubmitting}
            isRequired
          />

          <CustomCheckbox
            control={control}
            name="one_user_only"
            isDisabled={isSubmitting}
          >
            {roleFormModal.oneUserOnly}
          </CustomCheckbox>
        </ModalBody>

        <ModalFooter>
          <Button
            size="sm"
            type="button"
            variant="ghost"
            color="danger"
            onPress={() => onOpenChange(false)}
            isDisabled={isSubmitting}
          >
            {buttons.cancel}
          </Button>

          <Button
            size="sm"
            type="submit"
            color="primary"
            isLoading={isSubmitting}
            isDisabled={saveDisabled}
          >
            {buttons.save}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
