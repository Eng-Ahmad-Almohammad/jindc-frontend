"use client";

import { useGetRoles, useUpdateUserRoles } from "@/hooks";
import { addToast } from "@heroui/react";
import {
  Button,
  Checkbox,
  CheckboxGroup,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import {
  areStringIdArraysEqualAsSets,
  isUpdateSubmitDisabled,
} from "@workspace/utils";
import React, { useEffect, useState } from "react";

interface AssignRolesModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
  currentRoleIds: string[];
  onSuccess?: () => void;
}

export function AssignRolesModal({
  isOpen,
  onOpenChange,
  userId,
  currentRoleIds,
  onSuccess,
}: AssignRolesModalProps) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const [selectedRoleIds, setSelectedRoleIds] = useState<string[]>([]);
  const { data: roles } = useGetRoles();
  const { mutateAsync: updateRoles, isPending } = useUpdateUserRoles();

  const { assignRolesModal } = locale.user.usersSettings;
  const { buttons } = locale.common.global;

  const rolesUnchanged = areStringIdArraysEqualAsSets(
    selectedRoleIds,
    currentRoleIds,
  );

  const saveDisabled = isUpdateSubmitDisabled({
    isEditMode: true,
    hasUnsavedChanges: !rolesUnchanged,
    isValid: true,
    isPending,
  });

  useEffect(() => {
    if (isOpen) {
      setSelectedRoleIds([...currentRoleIds]);
    }
  }, [isOpen, currentRoleIds]);

  const handleSave = async () => {
    const response = await updateRoles({
      userId,
      roleIds: selectedRoleIds,
    });

    if (response?.success) {
      addToast({
        title: response.message,
        color: "success",
      });
      onOpenChange(false);
      onSuccess?.();
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["GetUserDetails", userId] });
        queryClient.invalidateQueries({ queryKey: ["GetUsers"] });
      }, 500);
    } else {
      addToast({
        title: response?.message ?? "Error",
        color: "danger",
      });
    }
  };

  return (
    <Modal
      size="lg"
      placement="center"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      scrollBehavior="inside"
    >
      <ModalContent>
        <ModalHeader>{assignRolesModal.title}</ModalHeader>

        <ModalBody className="flex flex-col gap-2">
          <p className="text-sm text-default-500">
            {assignRolesModal.description}
          </p>

          <CheckboxGroup
            value={selectedRoleIds}
            onValueChange={setSelectedRoleIds}
            className="gap-2"
          >
            {(roles?.data?.results || [])
              ?.filter((role) => role?.name !== "admin")
              ?.map((role) => (
                <Checkbox key={role.id} value={role.id}>
                  {role.name}
                </Checkbox>
              ))}
          </CheckboxGroup>
        </ModalBody>

        <ModalFooter>
          <Button
            variant="ghost"
            size="sm"
            color="danger"
            onPress={() => onOpenChange(false)}
          >
            {buttons.cancel}
          </Button>

          <Button
            color="primary"
            size="sm"
            onPress={handleSave}
            isLoading={isPending}
            isDisabled={saveDisabled}
          >
            {assignRolesModal.save}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
