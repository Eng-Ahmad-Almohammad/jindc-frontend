"use client";

import { useUpdateTrendingKPI } from "@/hooks";
import {
  UpdateTrendingKPIFormSchema,
  updateTrendingKPISchema,
} from "@/schemas";
import { useTrendingKPIsStore } from "@/stores";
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
import {
  ChangeColorPicker,
  IconPicker,
  MultilingualInput,
} from "@workspace/ui";
import { isUpdateSubmitDisabled } from "@workspace/utils";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function UpdateTrendingKpiModal() {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const {
    selectedTrendingKpi,
    setSelectedTrendingKpi,
    isUpdateModalOpen,
    setIsUpdateModalOpen,
  } = useTrendingKPIsStore();
  const { addNewKPI } = locale.user.kpis;
  const { buttons } = locale.common.global;
  const addNewKPITexts = addNewKPI;
  const kpiTexts = locale.user.kpis;
  const updateTrendingKPI = kpiTexts.updateTrendingKPI;

  const { mutateAsync: updateTrendingKPIRequest, isPending: isUpdating } =
    useUpdateTrendingKPI();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { isDirty, isValid },
  } = useForm({
    mode: "all",
    resolver: zodResolver(updateTrendingKPISchema({ locale })),
    defaultValues: {
      positive_change_color: ColorPickersPresets[0],
      negative_change_color: ColorPickersPresets[1],
    },
  });

  const positiveChangeColor = watch("positive_change_color");
  const negativeChangeColor = watch("negative_change_color");

  useEffect(() => {
    if (!selectedTrendingKpi || !isUpdateModalOpen) return;
    reset(
      selectedTrendingKpi as Partial<UpdateTrendingKPIFormSchema> as UpdateTrendingKPIFormSchema,
    );
  }, [selectedTrendingKpi, isUpdateModalOpen, reset]);

  const onSubmit = async (data: UpdateTrendingKPIFormSchema) => {
    const response = await updateTrendingKPIRequest({
      trendingKpiId: selectedTrendingKpi?.id ?? "",
      data,
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setSelectedTrendingKpi(null);
      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetTrendingKPIs"],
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
      isOpen={isUpdateModalOpen}
      onOpenChange={setIsUpdateModalOpen}
      scrollBehavior="inside"
    >
      <ModalContent
        className="px-4 py-2"
        as="form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader>
          {updateTrendingKPI?.title || locale.user.kpis.updateKPI.title}
        </ModalHeader>

        <Divider />

        <ModalBody className="grid md:grid-cols-6 gap-x-4 gap-y-6">
          <MultilingualInput
            inputType="input"
            control={control}
            nameAr="name_ar"
            nameEn="name_en"
            isRequiredAr
            isRequiredEn
            label={addNewKPI.enterKPIName}
            className="md:col-span-6"
            inputProps={{
              maxLength: 100,
            }}
            withCounter
          />

          <MultilingualInput
            inputType="input"
            control={control}
            nameAr="source_ar"
            nameEn="source_en"
            isRequiredAr
            isRequiredEn
            label={addNewKPITexts.enterSourceName}
            className="md:col-span-3"
            inputProps={{
              maxLength: 100,
            }}
            withCounter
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
            inputProps={{
              maxLength: 100,
            }}
            withCounter
          />

          <MultilingualInput
            inputType="input"
            control={control}
            nameAr="x_axis_label_ar"
            nameEn="x_axis_label_en"
            isRequiredAr
            isRequiredEn
            label={addNewKPITexts.enterXAxisLabel}
            className="md:col-span-3"
            inputProps={{
              maxLength: 100,
            }}
            withCounter
          />

          <MultilingualInput
            inputType="input"
            control={control}
            nameAr="y_axis_label_ar"
            nameEn="y_axis_label_en"
            isRequiredAr
            isRequiredEn
            label={addNewKPITexts.enterYAxisLabel}
            className="md:col-span-3"
            inputProps={{
              maxLength: 100,
            }}
            withCounter
          />

          <MultilingualInput
            inputType="textarea"
            className="md:col-span-6"
            control={control}
            nameAr="description_ar"
            nameEn="description_en"
            isRequiredAr
            isRequiredEn
            label={
              updateTrendingKPI?.enterDescription ||
              locale.user.kpis.updateKPI.enterDescription
            }
            textareaProps={{
              maxLength: 500,
              minRows: 4,
            }}
            withCounter
          />

          <ChangeColorPicker
            positiveChangeColor={positiveChangeColor ?? ""}
            negativeChangeColor={negativeChangeColor ?? ""}
            setValue={setValue}
          />

          <IconPicker
            control={control}
            name="icon"
            label={addNewKPI.selectIcon}
            className="md:col-span-3"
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
