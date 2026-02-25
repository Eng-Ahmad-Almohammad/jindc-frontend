"use client";

import { useUpdateDataset } from "@/hooks";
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
import { DatasetColumnCell, MultilingualInput, cn } from "@workspace/ui";
import React, { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";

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

  const { control, handleSubmit, reset } = useForm({
    mode: "all",
    resolver: zodResolver(updateDatasetSchema({ locale })),
  });

  const { fields } = useFieldArray({
    control,
    name: "selected_columns",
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
          />

          <section className="w-full flex flex-col gap-5">
            <label className="text-xl font-bold text-foreground">
              {addNewDataset.selectColumns}
            </label>
            {fields.length === 0 ? (
              <p className="text-center my-10 text-default-500">
                {addNewDataset.noSelectedColumns}
              </p>
            ) : (
              <menu
                className={cn(
                  "grid gap-4 md:grid-cols-3 lg:grid-cols-5 w-full",
                )}
              >
                {fields?.map((field, index) => (
                  <DatasetColumnCell
                    key={field.id}
                    control={control}
                    name="selected_columns"
                    index={index}
                  />
                ))}
              </menu>
            )}
          </section>
        </ModalBody>

        <ModalFooter>
          <Button
            type="submit"
            size="sm"
            color="primary"
            isLoading={isUpdating}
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
