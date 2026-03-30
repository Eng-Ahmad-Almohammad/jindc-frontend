/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { UpdateDetailedKpiForm, UpdateKpiForm } from "@/components";
import { useUpdateKPI } from "@/hooks";
import {
  UpdateDetailsKPIFormSchema,
  UpdateKPIFormSchema,
  updateDetailsKPISchema,
  updateKPISchema,
} from "@/schemas";
import { useKPIsStore } from "@/stores";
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
import { ColorPickersPresets } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { isUpdateSubmitDisabled } from "@workspace/utils";
import React from "react";
import {
  Control,
  SubmitHandler,
  UseFormReset,
  UseFormSetValue,
  UseFormWatch,
  useForm,
} from "react-hook-form";

export function UpdateKpiModal({ isDetailsKpi }: { isDetailsKpi?: boolean }) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();

  const {
    selectedKpi,
    setSelectedKpi,
    isUpdateModalOpen,
    setIsUpdateModalOpen,
  } = useKPIsStore();

  const { buttons } = locale.common.global;
  const { updateKPI: updateKPILocale } = locale.user.kpis;

  const { mutateAsync: updateKPI, isPending: isUpdating } = useUpdateKPI();

  const {
    control: kpiControl,
    reset: kpiReset,
    watch: kpiWatch,
    handleSubmit: kpiHandleSubmit,
    setValue: kpiSetValue,
    formState: kpiFormState,
  } = useForm({
    mode: "all",
    resolver: zodResolver(updateKPISchema({ locale })),
    defaultValues: {
      positive_change_color: ColorPickersPresets[0],
      negative_change_color: ColorPickersPresets[1],
    },
  });

  const {
    control: detailedKpiControl,
    reset: detailedKpiReset,
    handleSubmit: detailedKpiHandleSubmit,
    formState: detailedKpiFormState,
  } = useForm({
    mode: "all",
    resolver: zodResolver(updateDetailsKPISchema({ locale })),
  });

  const onSubmit = async (
    data: UpdateKPIFormSchema & UpdateDetailsKPIFormSchema,
  ) => {
    const { placements, refresh_period, periodic_duration, ...rest } = data;

    const response = await updateKPI({
      kpiId: selectedKpi?.id ?? "",
      data: {
        ...rest,
        refresh_period,
        ...(refresh_period === "year"
          ? {
              current_year: Number(periodic_duration),
            }
          : {
              current_quarter: Number(periodic_duration),
              current_year: new Date().getFullYear(),
            }),
      },
      isDetailsKpi,
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setSelectedKpi(null);

      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetKPIs"],
        });
      }, 500);

      setIsUpdateModalOpen(false);
      kpiReset();
      detailedKpiReset();
    }
  };

  const saveDisabled = isUpdateSubmitDisabled({
    isEditMode: true,
    hasUnsavedChanges: isDetailsKpi
      ? detailedKpiFormState.isDirty
      : kpiFormState.isDirty,
    isValid: isDetailsKpi ? detailedKpiFormState.isValid : kpiFormState.isValid,
    isPending: isUpdating,
  });

  return (
    <Modal
      size="5xl"
      placement="center"
      isOpen={isUpdateModalOpen}
      onOpenChange={setIsUpdateModalOpen}
      scrollBehavior="inside"
      hideCloseButton
      isDismissable={false}
    >
      <ModalContent
        className="px-4 py-2"
        as="form"
        onSubmit={
          isDetailsKpi
            ? detailedKpiHandleSubmit(
                onSubmit as SubmitHandler<UpdateDetailsKPIFormSchema>,
              )
            : kpiHandleSubmit(onSubmit)
        }
      >
        <ModalHeader>{updateKPILocale.title}</ModalHeader>

        <Divider />

        <ModalBody className="grid md:grid-cols-6 gap-x-4 gap-y-6 items-end">
          {!isDetailsKpi ? (
            <UpdateKpiForm
              control={kpiControl as Control<UpdateKPIFormSchema>}
              reset={kpiReset as UseFormReset<UpdateKPIFormSchema>}
              watch={kpiWatch as UseFormWatch<UpdateKPIFormSchema>}
              setValue={kpiSetValue as UseFormSetValue<UpdateKPIFormSchema>}
            />
          ) : (
            <UpdateDetailedKpiForm
              control={
                detailedKpiControl as Control<UpdateDetailsKPIFormSchema>
              }
              reset={
                detailedKpiReset as UseFormReset<UpdateDetailsKPIFormSchema>
              }
            />
          )}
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
            onPress={() => {
              setIsUpdateModalOpen(false);
              kpiReset();
              detailedKpiReset();
            }}
            isDisabled={isUpdating}
          >
            {buttons?.cancel}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
