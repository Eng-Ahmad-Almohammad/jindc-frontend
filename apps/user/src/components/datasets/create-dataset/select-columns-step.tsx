/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useGetDatasetDetails } from "@/hooks";
import { CreateDatasetSchema, createDatasetSchema } from "@/schemas";
import { useDatasetStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { DatasetColumnsPicker } from "@workspace/ui";
import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";

export function SelectColumnsStep() {
  const { locale } = useI18n();
  const hasFetchedStore = useRef(false);

  const {
    appendToDatasetDraft,
    removeFromDatasetDraft,
    datasetDraft,
    setIsSafeToNavigate,
  } = useDatasetStore();

  const { data, isPending } = useGetDatasetDetails({
    datasetId: datasetDraft?.superset_id || "",
  });

  const { control, watch, setValue } = useForm<CreateDatasetSchema>({
    mode: "all",
    resolver: zodResolver(createDatasetSchema({ locale })),
  });

  const selectedColumns = watch("selected_columns");
  const { addNewDataset } = locale.user.datasets;

  useEffect(() => {
    if (selectedColumns) {
      removeFromDatasetDraft("selected_columns");

      appendToDatasetDraft({
        selected_columns: selectedColumns || [],
      });
    }

    setIsSafeToNavigate(selectedColumns?.length > 0 ? true : false);
  }, [selectedColumns]);

  useEffect(() => {
    if (
      !hasFetchedStore.current &&
      datasetDraft?.selected_columns &&
      datasetDraft?.selected_columns?.length > 0
    ) {
      hasFetchedStore.current = true;

      setValue("selected_columns", datasetDraft?.selected_columns);
    }
  }, [hasFetchedStore.current, datasetDraft?.selected_columns]);

  return (
    <DatasetColumnsPicker<CreateDatasetSchema>
      control={control}
      name="selected_columns"
      className="mt-5"
      label={addNewDataset.selectColumns}
      isPending={isPending}
      data={data}
    />
  );
}
