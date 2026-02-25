"use client";

import { useDatasetStore } from "@/stores";
import { Chip } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { PreviewBox } from "@workspace/ui";
import React from "react";

export function DatasetPreviewBox() {
  const { locale, lang } = useI18n();
  const { datasetDraft } = useDatasetStore();
  const { addNewDataset } = locale.user.datasets;

  const previewBoxes = [
    {
      title: addNewDataset.selectedDataset,
      content: datasetDraft?.superset_dataset_id
        ? `${datasetDraft?.superset_table_name} (${datasetDraft?.superset_dataset_id})`
        : null,
    },
    {
      title: addNewDataset.selectedFolder,
      content:
        (datasetDraft?.node &&
          localize({ key: "node_name", lang, object: datasetDraft })) ||
        datasetDraft?.node,
    },
    {
      title: addNewDataset.enteredDatasetName,
      content:
        datasetDraft?.name_en || datasetDraft?.name_ar ? (
          <div className="flex flex-wrap gap-3">
            <p>{datasetDraft?.name_en}</p>
            <span>{"-"}</span>
            <p>{datasetDraft?.name_ar}</p>
          </div>
        ) : null,
    },
    {
      title: addNewDataset.selectedColumns,
      content:
        datasetDraft?.selected_columns?.length &&
        datasetDraft?.selected_columns?.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {datasetDraft?.selected_columns?.map((column) => (
              <Chip
                key={column?.name}
                className="flex items-center gap-2"
                color="primary"
                size="sm"
                variant="bordered"
              >
                <span className="font-bold">{column?.name}</span>
                <span>{":"}</span>
                <span>{column?.label}</span>
              </Chip>
            ))}
          </div>
        ) : null,
    },
  ];

  return (
    <menu className="flex flex-col gap-x-6 gap-y-2 p-5">
      {previewBoxes.map((box) => (
        <PreviewBox key={box.title} title={box.title} content={box.content} />
      ))}
    </menu>
  );
}
