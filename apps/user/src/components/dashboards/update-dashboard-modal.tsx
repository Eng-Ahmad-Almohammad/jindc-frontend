"use client";

import {
  useGetAvailableDashboards,
  useGetAvailableSections,
  useUpdateDashboard,
} from "@/hooks";
import { UpdateDashboardFormSchema, updateDashboardSchema } from "@/schemas";
import { useDashboardStore } from "@/stores";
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
  DashboardPicker,
  DashboardPlacementPicker,
  MultilingualInput,
} from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function UpdateDashboardModal() {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const {
    selectedDashboard,
    setSelectedDashboard,
    isEditModalOpen,
    setIsEditModalOpen,
  } = useDashboardStore();

  const { addNewDashboard, editDashboard } = locale.user.dashboards;
  const { buttons } = locale.common.global;

  const { mutateAsync: updateDashboard, isPending: isUpdating } =
    useUpdateDashboard();

  const { data: availableDashboards, isPending: isDashboardsPending } =
    useGetAvailableDashboards();
  const { data: availableSections, isPending: isSectionsPending } =
    useGetAvailableSections({});

  const addNewDashboardTyped = addNewDashboard as typeof addNewDashboard & {
    selectArabicDashboard: string;
    selectEnglishDashboard: string;
  };

  const { control, handleSubmit, reset } = useForm({
    mode: "all",
    resolver: zodResolver(updateDashboardSchema({ locale })),
  });

  useEffect(() => {
    if (!selectedDashboard || !isEditModalOpen) return;
    reset({
      name_ar: selectedDashboard.name_ar ?? "",
      name_en: selectedDashboard.name_en ?? "",
      description_ar: selectedDashboard.description_ar ?? "",
      description_en: selectedDashboard.description_en ?? "",
      entity_id: selectedDashboard.entity_id ?? "",
      superset_dashboard_id_ar:
        selectedDashboard.superset_dashboard_id_ar ?? "",
      superset_dashboard_id_en:
        selectedDashboard.superset_dashboard_id_en ?? "",
    });
  }, [selectedDashboard, isEditModalOpen, reset]);

  const onSubmit = async (data: UpdateDashboardFormSchema) => {
    if (!selectedDashboard?.id) return;
    const response = await updateDashboard({
      dashboardId: selectedDashboard.id,
      data: {
        name_en: data.name_en,
        name_ar: data.name_ar,
        description_en: data.description_en,
        description_ar: data.description_ar,
        entity_id: data.entity_id,
        superset_dashboard_id_en: data.superset_dashboard_id_en,
        superset_dashboard_id_ar: data.superset_dashboard_id_ar,
      },
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setSelectedDashboard(null);
      setIsEditModalOpen(false);
      reset();
      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetDashboards"],
        });
      }, 500);
    }
  };

  const handleCancel = () => {
    setIsEditModalOpen(false);
    setSelectedDashboard(null);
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
        <ModalHeader>{editDashboard.title}</ModalHeader>

        <Divider />

        <ModalBody className="flex flex-col gap-6">
          <DashboardPlacementPicker
            control={control}
            name="entity_id"
            label={addNewDashboardTyped.selectPlace}
            isPending={isSectionsPending}
            data={availableSections}
          />

          <DashboardPicker
            control={control}
            name="superset_dashboard_id_ar"
            label={addNewDashboardTyped.selectArabicDashboard}
            isPending={isDashboardsPending}
            data={availableDashboards}
          />

          <DashboardPicker
            control={control}
            name="superset_dashboard_id_en"
            label={addNewDashboardTyped.selectEnglishDashboard}
            isPending={isDashboardsPending}
            data={availableDashboards}
          />

          <MultilingualInput
            inputType="input"
            control={control}
            nameAr="name_ar"
            nameEn="name_en"
            isRequiredAr
            isRequiredEn
            label={addNewDashboard.enterDashboardName}
            className="w-full"
            inputProps={{
              maxLength: 100,
            }}
            withCounter
          />

          <MultilingualInput
            inputType="textarea"
            control={control}
            nameAr="description_ar"
            nameEn="description_en"
            isRequiredAr
            isRequiredEn
            label={addNewDashboard.enterDashboardDescription}
            textareaProps={{
              maxLength: 500,
            }}
            withCounter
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
