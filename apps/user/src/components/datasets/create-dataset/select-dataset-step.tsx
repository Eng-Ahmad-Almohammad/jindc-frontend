"use client";

import { useGetAvailableDatasets } from "@/hooks";
import { CreateDatasetSchema, createDatasetSchema } from "@/schemas";
import { useDatasetStore } from "@/stores";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { DatasetPicker } from "@workspace/ui";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export function SelectDatasetStep() {
  const { locale } = useI18n();
  const [page, setPage] = useState(1);

  const {
    appendToDatasetDraft,
    datasetDraft,
    setIsSafeToNavigate,
    removeFromDatasetDraft,
  } = useDatasetStore();

  const { data, isPending } = useGetAvailableDatasets({
    page,
  });

  const { control, watch, setValue } = useForm<CreateDatasetSchema>({
    mode: "all",
    resolver: zodResolver(createDatasetSchema({ locale })),
  });

  const supersetId = watch("superset_id");

  const { addNewDataset } = locale.user.datasets;

  useEffect(() => {
    if (datasetDraft?.superset_id && !supersetId) {
      appendToDatasetDraft({
        superset_id: datasetDraft.superset_id,
      });
      setValue("superset_id", datasetDraft.superset_id);
      setIsSafeToNavigate(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supersetId]);

  return (
    <DatasetPicker<CreateDatasetSchema>
      control={control}
      name="superset_id"
      className="mt-5"
      label={addNewDataset.selectDataset}
      defaultValue={datasetDraft?.superset_id}
      isPending={isPending}
      data={data}
      page={page}
      setPage={setPage}
      onChange={({ value, superset_table_name }) => {
        if (value) {
          appendToDatasetDraft({
            superset_id: value as string,
            superset_table_name,
          });

          removeFromDatasetDraft("selected_columns");
          removeFromDatasetDraft("name_en");
          removeFromDatasetDraft("name_ar");

          setIsSafeToNavigate(true);
        } else {
          removeFromDatasetDraft("superset_id");
          setIsSafeToNavigate(false);
        }
      }}
    />
  );
}
