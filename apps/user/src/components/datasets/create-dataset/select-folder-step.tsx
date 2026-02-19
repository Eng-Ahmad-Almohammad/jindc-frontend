"use client";

import { useGetContent } from "@/hooks";
import { CreateDatasetSchema, createDatasetSchema } from "@/schemas";
import { useDatasetStore } from "@/stores";
import { Input } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { DatasetFolderPicker } from "@workspace/ui";
import { Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDebounce } from "use-debounce";

export function SelectFolderStep() {
  const { locale } = useI18n();
  const {
    appendToDatasetDraft,
    datasetDraft,
    setIsSafeToNavigate,
    removeFromDatasetDraft,
  } = useDatasetStore();

  const { addNewDataset } = locale.user.datasets;
  const { search } = locale.common.global;

  const [searchValue, setSearchValue] = useState(search?.placeholder);
  const [debouncedSearchValue] = useDebounce(searchValue, 700);

  const { data, isPending } = useGetContent({
    query: debouncedSearchValue,
    providers: ["content_nodes"],
    type: ["folder"],
  });

  const { control, watch, setValue } = useForm<CreateDatasetSchema>({
    mode: "all",
    resolver: zodResolver(createDatasetSchema({ locale })),
  });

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
    <section>
      <Input
        variant="bordered"
        size="sm"
        className="max-w-xs me-auto"
        radius="sm"
        startContent={<Search className="size-4" />}
        onValueChange={setSearchValue}
        value={searchValue}
      />

      <DatasetFolderPicker
        control={control}
        name="node"
        label={addNewDataset.selectFolder}
        className="my-5"
        isPending={isPending}
        data={data}
        defaultValue={datasetDraft?.node}
        onChange={(value) => {
          if (value) {
            appendToDatasetDraft({
              node: value as string,
            });
            setIsSafeToNavigate(true);
          } else {
            removeFromDatasetDraft("node");
            setIsSafeToNavigate(false);
          }
        }}
      />
    </section>
  );
}
