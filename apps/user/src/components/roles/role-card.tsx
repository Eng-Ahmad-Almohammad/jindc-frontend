"use client";

import { isAuthorized } from "@/auth";
import { useDeleteRole } from "@/hooks";
import { useAuthStore } from "@/stores";
import {
  Button,
  ButtonProps,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Chip,
  Tooltip,
  addToast,
  useDisclosure,
} from "@heroui/react";
import { CardProps } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Role } from "@workspace/types";
import { ConfirmationModal, cn } from "@workspace/ui";
import { Eye, Pencil, Trash2 } from "lucide-react";
import React, { useMemo } from "react";

export function RoleCard({
  role,
  onEdit,
  className,
  ...props
}: {
  role: Role;
  onEdit: (role: Role) => void;
  className?: string;
} & Omit<CardProps, "role">) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const deleteDisclosure = useDisclosure();
  const { mutateAsync: deleteRole, isPending: isDeleting } = useDeleteRole();
  const queryClient = useQueryClient();
  const { permissionsMatrix } = useAuthStore();

  const { roleCard } = locale.user.usersSettings.rolesSettings;
  const { deleteRole: deleteRoleLocale } =
    locale.user.usersSettings.rolesSettings;
  const { buttons } = locale.common.global;

  const viewLabel = buttons?.view ?? "View";

  const { canWriteRoles, canViewRoles } = useMemo(
    () => ({
      canWriteRoles: isAuthorized({
        permissions: ["identity.role.write_role"],
        permissionsMatrix,
      }),
      canViewRoles: isAuthorized({
        permissions: ["identity.role.read_role"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  const handlePress = () => {
    push({
      href: UserRoutes.ROLE_DETAILS_PAGE.replace("ROLE_ID", role?.id ?? ""),
    });
  };

  const footerButtons = [
    {
      label: viewLabel,
      color: "primary",
      icon: <Eye className="size-4" />,
      onPress: handlePress,
      isVisible: canViewRoles || canWriteRoles,
    },
    {
      label: buttons?.edit,
      color: "warning",
      icon: <Pencil className="size-4" />,
      onPress: () => onEdit(role),
      isVisible: canWriteRoles,
    },
    {
      label: buttons?.delete,
      color: "danger",
      icon: <Trash2 className="size-4" />,
      onPress: deleteDisclosure.onOpen,
      isVisible: canWriteRoles,
    },
  ];

  const handleDelete = async () => {
    const response = await deleteRole({ roleId: role?.id ?? "" });

    if (response?.success) {
      deleteDisclosure.onClose();

      setTimeout(async () => {
        await queryClient.invalidateQueries({ queryKey: ["GetRoles"] });
      }, 500);
    }

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });
  };

  if (role?.name === "admin") return null;

  return (
    <>
      <Card
        className={cn("transition-all duration-300 ease-out", className)}
        {...props}
      >
        <CardHeader className="flex flex-row justify-between items-center gap-2 w-full">
          <div className="flex flex-col gap-2">
            <h3 className="text-start text-xl font-semibold">{role.name}</h3>
            {role.description && (
              <p className="text-sm text-default-500 line-clamp-2">
                {role.description}
              </p>
            )}
          </div>
        </CardHeader>

        <CardBody className="flex gap-2 flex-wrap items-center flex-row">
          <Chip
            color={role.is_active ? "success" : "default"}
            variant="flat"
            size="sm"
          >
            {role.is_active ? roleCard.active : roleCard.inactive}
          </Chip>

          {role?.one_user_only && (
            <Chip variant="flat" color="warning" size="sm">
              {roleCard.oneUserOnly}
            </Chip>
          )}

          <Chip color="primary" variant="bordered" size="sm">
            {roleCard.permissionsCount}: {role.permission_count ?? 0}
          </Chip>

          <Chip color="secondary" variant="bordered" size="sm">
            {roleCard.usersCount}: {role.user_count ?? 0}
          </Chip>
        </CardBody>

        <CardFooter className="flex items-center justify-end gap-2">
          {footerButtons.map(
            (item) =>
              item.isVisible && (
                <Tooltip content={item.label} key={item.label}>
                  <Button
                    size="sm"
                    variant="ghost"
                    color={item.color as ButtonProps["color"]}
                    isIconOnly
                    startContent={item.icon}
                    onPress={item.onPress}
                  />
                </Tooltip>
              ),
          )}
        </CardFooter>
      </Card>

      <ConfirmationModal
        title={deleteRoleLocale.title}
        content={deleteRoleLocale.content}
        isOpen={deleteDisclosure.isOpen}
        onOpenChange={deleteDisclosure.onOpenChange}
        confirmBtn={{
          isLoading: isDeleting,
          onPress: handleDelete,
        }}
        declineBtn={{
          isDisabled: isDeleting,
          disabled: isDeleting,
          onPress: deleteDisclosure.onClose,
        }}
      />
    </>
  );
}
