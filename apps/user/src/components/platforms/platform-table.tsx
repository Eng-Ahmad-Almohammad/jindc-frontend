"use client";

import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Tooltip,
} from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Platform } from "@workspace/types";
import { MultilingualLink } from "@workspace/ui";
import { Edit2, Trash2 } from "lucide-react";
import React from "react";

export function PlatformTable({
  platforms,
  onEdit,
  onDelete,
}: {
  platforms: Platform[];
  onEdit: (platform: Platform) => void;
  onDelete: (platform: Platform) => void;
}) {
  const { locale, lang } = useI18n();
  const { buttons } = locale.common.global;
  const { platformTable } = locale.user.platformManagement;
  const header = [
    { label: platformTable.nameAr, key: "name_ar" },
    { label: platformTable.nameEn, key: "name_en" },
    { label: platformTable.url, key: "url" },
    { label: platformTable.action, key: "action" },
  ];
  return (
    <Table aria-label="جدول المنصات">
      <TableHeader>
        {header.map((item) => (
          <TableColumn key={item.key}>{item.label}</TableColumn>
        ))}
      </TableHeader>
      <TableBody>
        {platforms.map((platform) => (
          <TableRow key={platform.id}>
            <TableCell>{platform.name_ar}</TableCell>
            <TableCell>{platform.name_en}</TableCell>
            <TableCell>
              <MultilingualLink
                href={platform.url}
                lang={lang}
                isExternal={true}
                className="text-primary hover:underline"
              >
                {platform.url}
              </MultilingualLink>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Tooltip content={buttons?.edit}>
                  <Button
                    isIconOnly
                    size="sm"
                    color="primary"
                    startContent={<Edit2 className="size-4 text-white" />}
                    onPress={() => onEdit(platform)}
                  />
                </Tooltip>
                <Tooltip content={buttons?.delete}>
                  <Button
                    isIconOnly
                    size="sm"
                    color="danger"
                    startContent={<Trash2 className="size-4" />}
                    onPress={() => onDelete(platform)}
                  />
                </Tooltip>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
