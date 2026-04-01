"use client";

import { useGetRoles, useUpdateUserRoles } from "@/hooks";
import { Spinner, addToast } from "@heroui/react";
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
import { paginationLimit } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { PaginationComponent } from "@workspace/ui";
import {
  areStringIdArraysEqualAsSets,
  isUpdateSubmitDisabled,
} from "@workspace/utils";
import React, { useEffect, useMemo, useState } from "react";

export function AssignRolesModal({
  isOpen,
  onOpenChange,
  userId,
  currentRoleIds,
  onSuccess,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
  currentRoleIds: string[];
  onSuccess?: () => void;
}) {
  const { locale, lang } = useI18n();
  const queryClient = useQueryClient();
  const [selectedRoleIds, setSelectedRoleIds] = useState<string[]>([]);
  const [rolesPage, setRolesPage] = useState(1);
  const { mutateAsync: updateRoles, isPending } = useUpdateUserRoles();

  const { data: roles, isPending: isRolesPending } = useGetRoles();

  const assignableRoles = useMemo(
    () => (roles?.data?.results ?? []).filter((role) => role?.name !== "admin"),
    [roles?.data?.results],
  );

  const paginatedRoles = useMemo(() => {
    const start = (rolesPage - 1) * paginationLimit.localRoles;
    return assignableRoles.slice(start, start + paginationLimit.localRoles);
  }, [assignableRoles, rolesPage]);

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
      setRolesPage(1);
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

          {isRolesPending && <Spinner color="primary" size="lg" />}

          <CheckboxGroup
            value={selectedRoleIds}
            onValueChange={setSelectedRoleIds}
            className="gap-2"
          >
            {paginatedRoles.map((role) => (
              <Checkbox key={role.id} value={role.id}>
                {localize({
                  key: "name",
                  lang,
                  object: role,
                })}
              </Checkbox>
            ))}
          </CheckboxGroup>

          <PaginationComponent
            totalRecords={assignableRoles.length}
            page={rolesPage}
            pageSize={paginationLimit.localRoles}
            setPage={setRolesPage}
            className="my-4"
          />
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
