"use client";

import { ApiCreationModal, MetadataModal } from "@/components";
import { Button, useDisclosure } from "@heroui/react";
import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Dataset } from "@workspace/types";
import React, { useState } from "react";

export function FolderTable({ data }: { data: Dataset[] }) {
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const {
    datasets,
    apiCreation,
    name,
    description,
    mydata,
    view,
    viewDetails,
    create,
  } = locale.web.section;

  // Metadata modal state
  const {
    isOpen: isMetadataOpen,
    onOpen: onMetadataOpen,
    onOpenChange: onMetadataOpenChange,
  } = useDisclosure();

  // API modal state
  const {
    isOpen: isApiOpen,
    onOpen: onApiOpen,
    onOpenChange: onApiOpenChange,
  } = useDisclosure();

  // Selected item state
  const [selectedItem, setSelectedItem] = useState<Dataset | null>(null);

  const columns = [
    {
      label: name,
      key: "name",
    },
    {
      label: description,
      key: "description",
    },
    {
      label: mydata,
      key: "mydata",
    },
    {
      label: view,
      key: "view",
    },
  ];

  const getCellContent = ({ item, key }: { item: Dataset; key: string }) => {
    if (key === "name")
      return localize({ lang: lang, object: item, key: "name" });

    if (key === "description")
      return (
        <Button variant="light" onPress={() => handleOpenMetadata(item)}>
          {view}
        </Button>
      );

    if (key === "mydata")
      return (
        <Button
          variant="light"
          onPress={() => {
            push({
              href: WebRoutes.FLEXMONSTER_PAGE.replace(
                "DASHBOARD_ID",
                item?.id?.toString() || "",
              ),
            });
          }}
        >
          {viewDetails}
        </Button>
      );

    if (key === "view")
      return (
        <Button
          variant="light"
          onPress={() => {
            handleOpenApi(item);
          }}
        >
          {create}
        </Button>
      );

    return null;
  };

  const handleOpenMetadata = (item: Dataset) => {
    setSelectedItem(item);
    onMetadataOpen();
  };

  const handleOpenApi = (item: Dataset) => {
    setSelectedItem(item);
    onApiOpen();
  };

  return (
    <>
      {selectedItem && (
        <>
          <MetadataModal
            isOpen={isMetadataOpen}
            onOpenChange={onMetadataOpenChange}
            title={datasets}
            tableName={
              localize({ lang: lang, object: selectedItem, key: "name" }) ||
              datasets
            }
            description={
              localize({
                lang: lang,
                object: selectedItem,
                key: "description",
              }) || ""
            }
          />

          <ApiCreationModal
            isOpen={isApiOpen}
            onOpenChange={onApiOpenChange}
            title={apiCreation}
            tableName={
              localize({ lang: lang, object: selectedItem, key: "name" }) ||
              datasets
            }
            tableId={selectedItem.id}
            columns={selectedItem.selected_columns}
          />
        </>
      )}

      <Table>
        <TableHeader>
          {columns.map((column) => (
            <TableColumn key={column.key} align="center">
              {column.label}
            </TableColumn>
          ))}
        </TableHeader>

        <TableBody>
          {data
            ?.filter((item) => item.is_published)
            .map((item) => (
              <TableRow key={item.id}>
                {columns.map((column) => (
                  <TableCell key={column.key}>
                    {getCellContent({ item, key: column.key })}
                  </TableCell>
                ))}
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </>
  );
}
