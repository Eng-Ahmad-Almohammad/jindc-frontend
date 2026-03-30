"use client";

import { useGetDatasetDetails, useUpdateDataset } from "@/hooks";
import { UpdateDatasetFormSchema, updateDatasetSchema } from "@/schemas";
import { useDatasetStore } from "@/stores";
import {
  Button,
  Divider,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  addToast,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { DatasetColumnsPicker, MultilingualInput } from "@workspace/ui";
import { isUpdateSubmitDisabled } from "@workspace/utils";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function UpdateDatasetModal() {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const {
    selectedDataset,
    setSelectedDataset,
    isEditModalOpen,
    setIsEditModalOpen,
  } = useDatasetStore();

  const { addNewDataset } = locale.user.datasets;
  const { editDataset } = locale.user.datasets;
  const { buttons } = locale.common.global;

  const { mutateAsync: updateDataset, isPending: isUpdating } =
    useUpdateDataset();

  const { data, isPending: isDetailsPending } = useGetDatasetDetails({
    datasetId: selectedDataset?.superset_dataset_id
      ? String(selectedDataset.superset_dataset_id)
      : "",
    enabled: isEditModalOpen && !!selectedDataset?.superset_dataset_id,
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isValid },
  } = useForm({
    mode: "all",
    resolver: zodResolver(updateDatasetSchema({ locale })),
  });

  useEffect(() => {
    if (!selectedDataset || !isEditModalOpen) return;
    reset({
      name_ar: selectedDataset.name_ar ?? "",
      name_en: selectedDataset.name_en ?? "",
      selected_columns:
        selectedDataset.selected_columns?.map((c) => ({
          name: c.name,
          label: c.label ?? c.name,
        })) ?? [],
    });
  }, [selectedDataset, isEditModalOpen, reset]);

  const onSubmit = async (data: UpdateDatasetFormSchema) => {
    if (!selectedDataset?.id) return;
    const response = await updateDataset({
      datasetId: selectedDataset.id,
      data: {
        name_ar: data.name_ar,
        name_en: data.name_en,
        selected_columns: data.selected_columns,
      },
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setSelectedDataset(null);
      setIsEditModalOpen(false);
      reset();
      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetDatasets"],
        });
      }, 500);
    }
  };

  const handleCancel = () => {
    setIsEditModalOpen(false);
    setSelectedDataset(null);
    reset();
  };

  const saveDisabled = isUpdateSubmitDisabled({
    isEditMode: true,
    hasUnsavedChanges: isDirty,
    isValid,
    isPending: isUpdating,
  });

  return (
    <Modal
      size="5xl"
      placement="center"
      isOpen={isEditModalOpen}
      onOpenChange={setIsEditModalOpen}
      scrollBehavior="inside"
    >
      <ModalContent
        className="px-4 py-2"
        as="form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader>{editDataset.title}</ModalHeader>

        <Divider />

        <ModalBody className="flex flex-col gap-6">
          <MultilingualInput
            inputType="input"
            control={control}
            nameAr="name_ar"
            nameEn="name_en"
            isRequiredAr
            isRequiredEn
            label={addNewDataset.enterDatasetName}
            className="w-full"
            withCounter
            inputProps={{ maxLength: 50 }}
          />

          <DatasetColumnsPicker
            control={control}
            name="selected_columns"
            label={addNewDataset.selectColumns}
            className="mt-5"
            isPending={isDetailsPending}
            data={data}
          />
        </ModalBody>

        <ModalFooter>
          <Button
            type="submit"
            size="sm"
            color="primary"
            isLoading={isUpdating}
            isDisabled={saveDisabled}
          >
            {buttons?.save}
          </Button>

          <Button
            type="button"
            size="sm"
            color="danger"
            variant="ghost"
            onPress={handleCancel}
            isDisabled={isUpdating}
          >
            {buttons?.cancel}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
