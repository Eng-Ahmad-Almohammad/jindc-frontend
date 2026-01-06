"use client";
import React, { useState } from "react";
import {Button, useDisclosure} from "@heroui/react";
import { Dataset } from "@workspace/types";
import { localize, useI18n } from "@workspace/i18n";
import {Table, TableHeader, TableColumn, TableBody, TableRow, TableCell} from "@heroui/react";
import { MetadataModal } from "./metadata-modal";
import { ApiCreationModal } from "./api-creation-modal";

export function FolderTable({data}: {data: Dataset[]}) {
  const { locale , lang } = useI18n();
  const { datasets,apiCreation, name, description, mydata, view, viewDetails, create } = locale.web.section;
  
  // Metadata modal state
  const { 
    isOpen: isMetadataOpen, 
    onOpen: onMetadataOpen, 
    onOpenChange: onMetadataOpenChange 
  } = useDisclosure();
  
  // API modal state
  const { 
    isOpen: isApiOpen, 
    onOpen: onApiOpen, 
    onOpenChange: onApiOpenChange 
  } = useDisclosure();
  
  // Selected item state
  const [selectedItem, setSelectedItem] = useState<Dataset | null>(null);

  const handleOpenMetadata = (item: Dataset) => {
    setSelectedItem(item);
    onMetadataOpen();
  };

  const handleOpenApi = (item: Dataset) => {
    setSelectedItem(item);
    onApiOpen();
  };
const published_datasets = data.filter((item) => item.is_published);
    return (
      <>
      {selectedItem && (
        <>
          <MetadataModal
            isOpen={isMetadataOpen}
            onOpenChange={onMetadataOpenChange}
            title={datasets}
            tableName={localize({lang: lang, object: selectedItem, key: "name"}) || datasets}
            description={localize({lang: lang, object: selectedItem, key: "description"}) || ""}
          />
          <ApiCreationModal
            isOpen={isApiOpen}
            onOpenChange={onApiOpenChange}
            title={apiCreation}
            tableName={localize({lang: lang, object: selectedItem, key: "name"}) || datasets}
            tableId={selectedItem.id}
            columns={selectedItem.selected_columns}
          />
        </>
      )}
       <Table>
        <TableHeader>
          <TableColumn align="center">{name}</TableColumn>
          <TableColumn align="center">{description}</TableColumn>
          <TableColumn align="center">{mydata}</TableColumn>
          <TableColumn align="center">{view}</TableColumn>
        </TableHeader>
        <TableBody>
          {published_datasets.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{localize({lang: lang, object: item, key: "name"})}</TableCell>
              <TableCell><Button variant="light" onPress={() => handleOpenMetadata(item)}>{view}</Button></TableCell>
              <TableCell><Button variant="light">{viewDetails}</Button></TableCell>
              <TableCell><Button variant="light"  onPress={() => {handleOpenApi(item)
              }}>{create}</Button></TableCell>
            </TableRow>
          ))}
        </TableBody>
       </Table>
       </>
      );
}

