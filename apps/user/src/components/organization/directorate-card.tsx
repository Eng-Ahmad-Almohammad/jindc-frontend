"use client";

import { DirectorateFormModal } from "@/components/organization/directorate-form-modal";
import { IsActiveChip } from "@/components/organization/is-active-chip";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Tooltip,
} from "@heroui/react";
import { CardProps } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Directorate } from "@workspace/types";
import { cn } from "@workspace/ui";
import { Pencil } from "lucide-react";
import React from "react";

export function DirectorateCard({
  directorate,
  onEdit,
  showEditButton = true,
  className,
  ...props
}: {
  directorate: Directorate;
  onEdit?: (directorate: Directorate) => void;
  showEditButton?: boolean;
  className?: string;
} & Omit<CardProps, "directorate">) {
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const editDisclosure = useDisclosure();

  const name = localize({
    key: "name",
    lang,
    object: directorate,
  });

  const handleEdit = () => {
    if (onEdit) {
      onEdit(directorate);
    } else {
      editDisclosure.onOpen();
    }
  };

  return (
    <>
      <Card
        isPressable
        className={cn("min-h-32 transition-all duration-300", className)}
        onPress={() =>
          push({
            href: UserRoutes.DIRECTORATE_DETAILS_PAGE.replace(
              "DIRECTORATE_ID",
              directorate?.id ?? "",
            ),
          })
        }
        {...props}
      >
        <CardHeader className="flex flex-row justify-between items-center gap-2 w-full">
          <h3 className="text-start text-xl font-semibold line-clamp-1">
            {name}
          </h3>
          {directorate.is_active !== undefined && (
            <IsActiveChip isActive={directorate.is_active} />
          )}
        </CardHeader>

        <CardBody />

        {showEditButton && (
          <CardFooter className="flex items-center justify-end gap-2">
            <Tooltip content={locale.common.global.buttons?.edit}>
              <Button
                size="sm"
                variant="ghost"
                color="warning"
                isIconOnly
                startContent={<Pencil className="size-4" />}
                onPress={handleEdit}
              />
            </Tooltip>
          </CardFooter>
        )}
      </Card>

      {!onEdit && (
        <DirectorateFormModal
          isOpen={editDisclosure.isOpen}
          onOpenChange={editDisclosure.onOpenChange}
          onClose={editDisclosure.onClose}
          directorate={directorate}
          action="update"
        />
      )}
    </>
  );
}
