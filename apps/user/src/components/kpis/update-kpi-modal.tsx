/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useUpdateKPI } from "@/hooks";
import { UpdateKPIFormSchema, updateKPISchema } from "@/schemas";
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
import { useI18n } from "@workspace/i18n";
import {
  CustomColorPicker,
  CustomInput,
  CustomSelect,
  IconPicker,
  MultilingualInput,
  PeriodicDurationSelect,
} from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

const FirstColorPreset = "#10b981";
const SecondColorPreset = "#f44336";
const presets = [FirstColorPreset, SecondColorPreset];

export function UpdateKpiModal({ isDetailsKpi }: { isDetailsKpi?: boolean }) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const {
    selectedKpi,
    setSelectedKpi,
    isUpdateModalOpen,
    setIsUpdateModalOpen,
  } = useKPIsStore();

  const { addNewKPI, updateKPI: updateKPILocale } = locale.user.kpis;
  const { refreshPeriod } = locale.common.forms.select;
  const { buttons } = locale.common.global;

  const { mutateAsync: updateKPI, isPending: isUpdating } = useUpdateKPI();

  const { control, handleSubmit, reset, watch } = useForm({
    mode: "all",
    resolver: zodResolver(updateKPISchema({ locale })),
  });

  const refreshPeriodValue = watch("refresh_period");
  const positiveChangeColor = watch("positive_change_color");
  const negativeChangeColor = watch("negative_change_color");

  useEffect(() => {
    if (!selectedKpi || !isUpdateModalOpen) return;
    reset({
      ...selectedKpi,
      placements: [],
      previous_value: "",
    });
  }, [selectedKpi, isUpdateModalOpen, reset]);

  const onSubmit = async (data: UpdateKPIFormSchema) => {
    const { placements, ...rest } = data;

    const response = await updateKPI({
      kpiId: selectedKpi?.id ?? "",
      data: rest,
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
      reset();
    }
  };

  const handleCancel = () => {
    setIsUpdateModalOpen(false);
    reset();
  };

  return (
    <Modal
      size="5xl"
      placement="center"
      isOpen={isUpdateModalOpen}
      onOpenChange={setIsUpdateModalOpen}
      scrollBehavior="inside"
    >
      <ModalContent
        className="px-4 py-2"
        as="form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader>{updateKPILocale.title}</ModalHeader>

        <Divider />

        <ModalBody className="grid md:grid-cols-6 gap-x-4 gap-y-6 items-end">
          <MultilingualInput
            inputType="input"
            control={control}
            nameAr="name_ar"
            nameEn="name_en"
            isRequiredAr
            isRequiredEn
            label={addNewKPI.enterKPIName}
            className="md:col-span-3"
          />

          <MultilingualInput
            inputType="input"
            control={control}
            nameAr="unit_ar"
            nameEn="unit_en"
            isRequiredAr
            isRequiredEn
            label={addNewKPI.enterUnitName}
            className="md:col-span-3"
          />

          <CustomInput
            control={control}
            name="previous_value"
            label={updateKPILocale.enterPreviousValue}
            className="md:col-span-2"
            isRequired={false}
          />

          <CustomSelect
            control={control}
            name="refresh_period"
            variant="bordered"
            labelPlacement="outside-top"
            label={addNewKPI.selectRefreshPeriod}
            className="md:col-span-2"
            options={[
              { id: "year", label: refreshPeriod.year },
              {
                id: "quarter",
                label: refreshPeriod.quarter,
              },
            ]}
          />

          <PeriodicDurationSelect
            control={control}
            className="md:col-span-2"
            name="periodic_duration"
            refreshPeriod={refreshPeriodValue}
            variant="bordered"
            labelPlacement="outside-top"
          />

          <CustomColorPicker
            control={control}
            name="positive_change_color"
            label={addNewKPI.selectPositiveChangeColor}
            description={addNewKPI.selectPositiveChangeColorDefault}
            inputType="preset"
            presets={presets}
            disabledKeys={[negativeChangeColor]}
            isReadOnly={false}
            className="md:col-span-3"
          />

          <CustomColorPicker
            control={control}
            name="negative_change_color"
            label={addNewKPI.selectNegativeChangeColor}
            description={addNewKPI.selectNegativeChangeColorDefault}
            inputType="preset"
            presets={presets}
            disabledKeys={[positiveChangeColor]}
            isReadOnly={false}
            className="md:col-span-3"
          />

          <IconPicker
            control={control}
            name="icon"
            label={addNewKPI.selectIcon}
          />

          <CustomColorPicker
            control={control}
            name="icon_color"
            label={updateKPILocale.selectIconColor}
            className="md:col-span-2"
          />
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
