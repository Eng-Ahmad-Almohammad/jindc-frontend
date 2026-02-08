"use client";

import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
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

export interface UserCardProps extends CardProps {
  user: User;
  isSelectionMode?: boolean;
  isSelected?: boolean;
  onSelectionChange?: (selected: boolean) => void;
  className?: string;
}

export function UserCard({
  user,
  isSelectionMode = false,
  isSelected,
  onSelectionChange,
  className,
  ...props
}: UserCardProps) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { userCard } = locale.user.usersSettings;

  const handleNavigate = () => {
    push({
      href: UserRoutes.USER_DETAILS_PAGE.replace("USER_ID", user.id ?? ""),
    });
  };

  const handleCardPress = () => {
    if (isSelectionMode && onSelectionChange) {
      onSelectionChange(!isSelected);
    }
  };

  return (
    <Card
      className={cn(
        "transition-all duration-300 ease-out border border-transparent",
        isSelectionMode && "cursor-pointer",
        isSelected &&
          "bg-primary/20 dark:bg-primary-900/20 border border-primary",
        className,
      )}
      isPressable={isSelectionMode}
      onPress={handleCardPress}
      {...props}
    >
      <CardHeader className="flex flex-row justify-between items-center gap-2 w-full">
        <div className="flex flex-col gap-2">
          <h3 className="text-start text-xl font-semibold">{user.full_name}</h3>

          <p className="text-sm text-gray-400">{user.email}</p>
        </div>
      </CardHeader>

      <CardBody className="flex flex-col gap-2">
        <div className="flex gap-2 flex-wrap">
          <Chip color="primary" size="sm">
            {userCard.rolesCount}: {user.role_count}
          </Chip>
          <Chip color="secondary" size="sm">
            {userCard.permissionsCount}: {user.effective_permission_count}
          </Chip>
        </div>
      </CardBody>

      {!isSelectionMode && (
        <CardFooter className="flex items-center justify-end gap-2">
          <div
            role="presentation"
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <Button
              size="sm"
              color="primary"
              isIconOnly
              startContent={<Eye className="size-4" />}
              onPress={handleNavigate}
            />
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
