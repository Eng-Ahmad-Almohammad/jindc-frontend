"use client";

import { BASE_BACKEND_API } from "@/constants";
import { CreateDatasetSchema, createDatasetSchema } from "@/schemas";
import { useDatasetStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { DatasetFolderPicker } from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function SelectFolderStep() {
  const { locale } = useI18n();
  const {
    appendToDatasetDraft,
    datasetDraft,
    setIsSafeToNavigate,
    removeFromDatasetDraft,
  } = useDatasetStore();

  const { control, watch, setValue } = useForm<CreateDatasetSchema>({
    mode: "all",
    resolver: zodResolver(createDatasetSchema()),
  });

  const { addNewDataset } = locale.user.datasets;
  const { search } = locale.common.global;

  const node = watch("node");

  useEffect(() => {
    if (datasetDraft?.node && !node) {
      appendToDatasetDraft({
        node: datasetDraft.node,
      });
      setValue("node", datasetDraft.node);
      setIsSafeToNavigate(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [node]);

  return (
    <DatasetFolderPicker
      control={control}
      name="node"
      label={addNewDataset.selectFolder}
      BASE_BACKEND_API={BASE_BACKEND_API}
      providers={["content_nodes"]}
      type={["folder"]}
      enabled={true}
      className="my-5"
      query={search?.placeholder}
      defaultValue={datasetDraft?.superset_id}
      onChange={(value) => {
        if (value) {
          appendToDatasetDraft({
            superset_id: value as string,
          });
          setIsSafeToNavigate(true);
        } else {
          removeFromDatasetDraft("node");
          setIsSafeToNavigate(false);
        }
      }}
    />
  );
}
