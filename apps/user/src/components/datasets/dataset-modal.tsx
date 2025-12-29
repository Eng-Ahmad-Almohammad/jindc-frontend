"use client";

import { useCreateDataset } from "@/hooks";
import { CreateDatasetSchema, createDatasetSchema } from "@/schemas";
import {
  Button,
  Divider,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalProps,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { Dataset } from "@workspace/types";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function DatasetModal({
  dataset,
  ...props
}: Omit<ModalProps, "children"> & {
  dataset?: Dataset | null;
}) {
  const { locale } = useI18n();
  const { mutateAsync, isPending } = useCreateDataset();
  const queryClient = useQueryClient();

  const { buttons } = locale.common.global;
  const { addNewDataset } = locale.user.datasets;

  const { handleSubmit, reset, setValue } = useForm<CreateDatasetSchema>({
    mode: "all",
    resolver: zodResolver(createDatasetSchema()),
  });

  useEffect(() => {
    if (dataset) {
      Object.entries(dataset).forEach(([key, value]) => {
        setValue(key as keyof CreateDatasetSchema, value as string);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataset]);

  const handleCreateDataset = async (data: CreateDatasetSchema) => {
    const response = await mutateAsync({
      data,
    });

    if (response?.success) {
      if (props?.onClose) props?.onClose();
      reset();

      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetDatasets"],
        });
      }, 500);
    }
  };

  return (
    <Modal
      size="2xl"
      placement="center"
      isDismissable={false}
      hideCloseButton
      {...props}
    >
      <ModalContent
        className="px-4 py-2"
        as="form"
        onSubmit={handleSubmit(handleCreateDataset)}
      >
        <ModalHeader className="flex items-center gap-2">
          <p>{addNewDataset?.addNewDataset}</p>
        </ModalHeader>

        <Divider />

        <ModalBody className="flex flex-col gap-3 overflow-y-scroll max-h-[60vh]"></ModalBody>

        <ModalFooter>
          <Button isLoading={isPending} type="submit" size="sm" color="primary">
            {buttons?.save}
          </Button>

          <Button
            isDisabled={isPending}
            disabled={isPending}
            type="button"
            size="sm"
            color="danger"
            variant="ghost"
            onPress={() => {
              if (props?.onClose) props?.onClose();
              reset();
            }}
          >
            {buttons?.cancel}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
