"use client";

import { useAssignPermissionsToRole, useGetPermissionsTree } from "@/hooks";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Checkbox,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  addToast,
} from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { localize, useI18n } from "@workspace/i18n";
import { Permission, PermissionTree } from "@workspace/types";
import React, { useEffect, useMemo, useState } from "react";

type AssignPermissionsModalProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  roleId: string;
  currentPermissionIds: string[];
  onSuccess?: () => void;
};

type ModelGroup = {
  app: string;
  model: string;
  permissions: Permission[];
};

function getModelGroups(tree: PermissionTree | null | undefined): ModelGroup[] {
  if (!tree) return [];
  const groups: ModelGroup[] = [];
  for (const app of Object.keys(tree)) {
    const models = tree[app];
    if (!models || typeof models !== "object") continue;
    for (const model of Object.keys(models)) {
      const actions = models[model];
      if (!actions || typeof actions !== "object") continue;
      const permissions = Object.values(actions).filter(
        (p): p is Permission => p != null && typeof p === "object" && "id" in p,
      );
      if (permissions.length > 0) {
        groups.push({ app, model, permissions });
      }
    }
  }
  return groups;
}

export function AssignPermissionsModal({
  isOpen,
  onOpenChange,
  roleId,
  currentPermissionIds,
  onSuccess,
}: AssignPermissionsModalProps) {
  const { locale, lang } = useI18n();
  const queryClient = useQueryClient();
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const { data: permissionsTree } = useGetPermissionsTree();
  const { mutateAsync: assignPermissions, isPending } =
    useAssignPermissionsToRole();

  const modelGroups = useMemo(
    () => getModelGroups(permissionsTree?.data ?? null),
    [permissionsTree?.data],
  );

  useEffect(() => {
    if (isOpen) {
      setSelectedIds(new Set(currentPermissionIds));
    }
  }, [isOpen, currentPermissionIds]);

  const handleToggle = (permissionId: string, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(permissionId);
      else next.delete(permissionId);
      return next;
    });
  };

  const handleSave = async () => {
    const response = await assignPermissions({
      roleId,
      permissionIds: Array.from(selectedIds),
    });

    if (response?.success) {
      addToast({ title: response.message, color: "success" });
      onOpenChange(false);
      onSuccess?.();
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["GetRoleDetails", roleId] });
        queryClient.invalidateQueries({ queryKey: ["GetRoles"] });
      }, 500);
    } else {
      addToast({
        title: response?.message ?? "Error",
        color: "danger",
      });
    }
  };

  const { assignPermissionsModal } = locale.user.usersSettings.roleDetails;
  const { buttons } = locale.common.global;

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      placement="center"
      size="5xl"
    >
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold">
            {assignPermissionsModal.title}
          </h2>
          <p className="text-sm text-default-500">
            {assignPermissionsModal.description}
          </p>
        </ModalHeader>

        <ModalBody className="max-h-[60vh] overflow-y-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {modelGroups?.map(({ app, model, permissions }) => (
            <Card key={`${app}-${model}`} shadow="sm">
              <CardHeader className="flex flex-col gap-1 justify-start items-start w-fit">
                <h3 className="text-lg font-semibold capitalize text-start">
                  {model}
                </h3>
                <p className="text-sm text-default-500 text-start">{app}</p>
              </CardHeader>

              <CardBody className="pt-0 flex flex-col gap-2">
                {permissions?.map((permission) => {
                  const id = permission.id ?? "";

                  return (
                    <Checkbox
                      key={id}
                      isSelected={selectedIds.has(id)}
                      onValueChange={(checked) => handleToggle(id, checked)}
                      isDisabled={isPending}
                      className="items-start"
                      classNames={{
                        base: "max-w-full",
                        label:
                          "min-w-0 wrap-break-word whitespace-normal overflow-visible",
                      }}
                    >
                      <p className="text-xs text-default-500 wrap-break-word whitespace-normal text-start">
                        {localize({
                          key: "description",
                          lang,
                          object: permission,
                        }) || permission?.code}
                      </p>
                    </Checkbox>
                  );
                })}
              </CardBody>
            </Card>
          ))}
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
          >
            {assignPermissionsModal.save}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
