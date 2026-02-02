"use client";

import { useAssignRoleToUsers, useGetRoles } from "@/hooks";
import { addToast } from "@heroui/react";
import { Button, Select, SelectItem } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import React, { useState } from "react";

interface BulkAssignRoleSectionProps {
  selectedUserIds: string[];
  onSuccess: () => void;
  handleSelectAll: () => void;
  usersCount: number;
}

export function BulkAssignRoleSection({
  selectedUserIds,
  onSuccess,
  handleSelectAll,
  usersCount,
}: BulkAssignRoleSectionProps) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const [selectedRoleId, setSelectedRoleId] = useState<string>("");

  const { data: roles } = useGetRoles();
  const { mutateAsync: assignRole, isPending } = useAssignRoleToUsers();

  const { bulkAssign } = locale.user.usersSettings;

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

  return (
    <div className="flex flex-wrap items-end gap-4 p-4">
      <Select
        label={bulkAssign.selectRole}
        size="sm"
        variant="bordered"
        labelPlacement="outside"
        className="max-w-[200px]"
        selectedKeys={selectedRoleId ? [selectedRoleId] : []}
        onSelectionChange={(keys) => {
          const key = Array.from(keys)[0] as string;
          setSelectedRoleId(key ?? "");
        }}
      >
        {(roles?.data?.results || [])?.map((role) => (
          <SelectItem key={role.id}>{role.name}</SelectItem>
        ))}
      </Select>

      <Button
        size="sm"
        color="primary"
        onPress={handleAssign}
        isLoading={isPending}
      >
        {bulkAssign.assign}
      </Button>

      <Button
        size="sm"
        variant="ghost"
        color="primary"
        onPress={handleSelectAll}
      >
        {selectedUserIds?.length === usersCount
          ? locale.common.global.buttons.deselectAll
          : locale.common.global.buttons.selectAll}
      </Button>
    </div>
  );
}
