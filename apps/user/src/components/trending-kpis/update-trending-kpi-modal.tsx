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
import { useI18n } from "@workspace/i18n";
import {
  CustomColorPicker,
  CustomInput,
  IconPicker,
  MultilingualInput,
} from "@workspace/ui";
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

  const { control, handleSubmit, reset } = useForm<UpdateTrendingKPIFormSchema>(
    {
      mode: "all",
      resolver: zodResolver(updateTrendingKPISchema({ locale })),
    },
  );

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
            className="md:col-span-3"
          />

          <MultilingualInput
            inputType="textarea"
            className="md:col-span-3"
            control={control}
            nameAr="description_ar"
            nameEn="description_en"
            isRequiredAr
            isRequiredEn
            label={
              updateTrendingKPI?.enterDescription ||
              locale.user.kpis.updateKPI.enterDescription
            }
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
          />

          <IconPicker
            control={control}
            name="icon"
            label={addNewKPI.selectIcon}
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

          <MultilingualInput
            inputType="input"
            control={control}
            nameAr="x_axis_label_ar"
            nameEn="x_axis_label_en"
            isRequiredAr
            isRequiredEn
            label={addNewKPITexts.enterXAxisLabel}
            className="md:col-span-3"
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
          />

          <CustomColorPicker<UpdateTrendingKPIFormSchema>
            control={control}
            name="positive_change_color"
            label={addNewKPI.selectPositiveChangeColor}
            className="md:col-span-2"
          />

          <CustomColorPicker<UpdateTrendingKPIFormSchema>
            control={control}
            name="negative_change_color"
            label={addNewKPI.selectNegativeChangeColor}
            className="md:col-span-2"
          />

          <CustomColorPicker<UpdateTrendingKPIFormSchema>
            control={control}
            name="cached_trend_color"
            label={addNewKPITexts.selectCachedTrendColor}
            className="md:col-span-2"
          />

          <CustomInput
            control={control}
            name="cache_refresh_interval_hours"
            label={addNewKPITexts.enterCacheRefreshInterval}
            className="md:col-span-3"
          />

          <CustomInput
            control={control}
            name="max_cached_trend_points"
            label={addNewKPITexts.enterMaxCachedTrendPoints}
            className="md:col-span-3"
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
