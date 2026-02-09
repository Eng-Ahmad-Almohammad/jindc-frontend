"use client";

import { BulkAssignRoleOptionCard } from "@/components/roles/bulk-assign-role-option-card";
import { useAssignRoleToUsers, useGetRoles } from "@/hooks";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  addToast,
} from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { Role } from "@workspace/types";
import { cn } from "@workspace/ui";
import React, { useState } from "react";

interface BulkAssignRoleSectionProps {
  className?: string;
  selectedUserIds: string[];
  onSuccess: () => void;
  handleSelectAll: () => void;
  usersCount: number;
  isSelectionMode: boolean;
  onEnterSelectionMode: () => void;
  onExitSelectionMode: () => void;
}

export function BulkAssignRoleSection({
  className,
  selectedUserIds,
  onSuccess,
  handleSelectAll,
  usersCount,
  isSelectionMode,
  onEnterSelectionMode,
  onExitSelectionMode,
}: BulkAssignRoleSectionProps) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [selectedRoleId, setSelectedRoleId] = useState<string>("");

  const { data: roles } = useGetRoles();
  const { mutateAsync: assignRole, isPending } = useAssignRoleToUsers();

  const { bulkAssign } = locale.user.usersSettings;
  const { buttons } = locale.common.global;
  const rolesList = roles?.data?.results ?? [];

  const handleAssign = async () => {
    if (!selectedRoleId) {
      addToast({
        title: bulkAssign.selectRole,
        color: "warning",
      });
      return;
    }

    const response = await assignRole({
      roleId: selectedRoleId,
      userIds: selectedUserIds,
    });

    if (response?.success) {
      addToast({
        title: response.message,
        color: "success",
      });
      onSuccess();
      setIsRoleModalOpen(false);
      setSelectedRoleId("");
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["GetUsers"] });
      }, 500);
    } else {
      addToast({
        title: response?.message ?? "Error",
        color: "danger",
      });
    }
  };

  const handleOpenRoleModal = () => {
    setSelectedRoleId("");
    setIsRoleModalOpen(true);
  };

  const handleCloseRoleModal = () => {
    setIsRoleModalOpen(false);
    setSelectedRoleId("");
  };

  if (!isSelectionMode) {
    return (
      <div className="flex flex-wrap items-end gap-4 p-4">
        <Button size="sm" color="primary" onPress={onEnterSelectionMode}>
          {bulkAssign.enterSelectionMode}
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className={cn("flex flex-wrap items-end gap-4 p-4", className)}>
        <Button size="sm" color="primary" onPress={handleOpenRoleModal}>
          {bulkAssign.assign}
        </Button>

        <Button size="sm" color="primary" onPress={handleSelectAll}>
          {selectedUserIds?.length === usersCount
            ? locale.common.global.buttons.deselectAll
            : locale.common.global.buttons.selectAll}
        </Button>

        <Button size="sm" onPress={onExitSelectionMode}>
          {bulkAssign.exitSelectionMode}
        </Button>
      </div>

      <Modal
        isOpen={isRoleModalOpen}
        onOpenChange={setIsRoleModalOpen}
        placement="center"
        size="2xl"
        scrollBehavior="inside"
        onClose={handleCloseRoleModal}
      >
        <ModalContent>
          <ModalHeader>{bulkAssign.selectRoleModalTitle}</ModalHeader>
          <ModalBody className="gap-3">
            {rolesList.length === 0 ? (
              <p className="text-default-500">
                {locale.user.usersSettings.rolesSettings.empty}
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {rolesList.map((role: Role) => (
                  <BulkAssignRoleOptionCard
                    key={role.id}
                    role={role}
                    isSelected={selectedRoleId === role.id}
                    onSelect={() => setSelectedRoleId(role.id ?? "")}
                  />
                ))}
              </div>
            )}
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" onPress={handleCloseRoleModal}>
              {buttons?.cancel}
            </Button>
            <Button
              color="primary"
              onPress={handleAssign}
              isLoading={isPending}
              isDisabled={!selectedRoleId}
            >
              {bulkAssign.assign}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
