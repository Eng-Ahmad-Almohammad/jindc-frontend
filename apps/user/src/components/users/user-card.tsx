"use client";

import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Checkbox,
  Chip,
} from "@heroui/react";
import { CardProps } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { User } from "@workspace/types";
import { cn } from "@workspace/ui";
import { Eye } from "lucide-react";
import React from "react";

export function UserCard({
  user,
  isSelected,
  onSelectionChange,
  className,
  ...props
}: {
  user: User;
  isSelected?: boolean;
  onSelectionChange?: (selected: boolean) => void;
  className?: string;
} & CardProps) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { userCard } = locale.user.usersSettings;

  const handlePress = () => {
    push({
      href: UserRoutes.USER_DETAILS_PAGE.replace("USER_ID", user.id ?? ""),
    });
  };

  return (
    <Card
      className={cn(
        "transition-all duration-300 ease-out",
        isSelected && "bg-primary-50 dark:bg-primary-900/20",
        className,
      )}
      {...props}
    >
      <CardHeader className="flex flex-row justify-between items-center gap-2 w-full">
        <div className="flex flex-col gap-2">
          <h3 className="text-start text-xl font-semibold">{user.full_name}</h3>

          <p className="text-sm text-gray-400">{user.email}</p>
        </div>

        <Checkbox
          size="lg"
          isSelected={isSelected}
          onValueChange={onSelectionChange}
        />
      </CardHeader>

      <CardBody className="flex flex-col gap-2">
        <Chip
          color={user.is_active ? "success" : "default"}
          variant="flat"
          size="sm"
        >
          {user.is_active ? userCard.active : userCard.inactive}
        </Chip>
        <div className="flex gap-2 flex-wrap">
          <Chip color="primary" variant="bordered" size="sm">
            {userCard.rolesCount}: {user.role_count}
          </Chip>
          <Chip color="secondary" variant="bordered" size="sm">
            {userCard.permissionsCount}: {user.effective_permission_count}
          </Chip>
        </div>
      </CardBody>

      <CardFooter className="flex items-center justify-end gap-2">
        <Button
          size="sm"
          variant="ghost"
          color="primary"
          isIconOnly
          startContent={<Eye className="size-4" />}
          onPress={handlePress}
        />
      </CardFooter>
    </Card>
  );
}
