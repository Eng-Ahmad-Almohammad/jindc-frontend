"use client";

import { useCreateGovIndicator, useGetKPIs } from "@/hooks";
import { GovIndicatorSchema, govIndicatorSchema } from "@/schemas";
import {
  Button,
  Divider,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalProps,
  addToast,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { localize, useI18n } from "@workspace/i18n";
import { CustomSelect, MultilingualInput } from "@workspace/ui";
import React, { useMemo } from "react";
import { useForm } from "react-hook-form";

export function AddGovIndicatorModal({
  govId,
  isDetailsKpi = false,
  ...props
}: Omit<ModalProps, "children"> & {
  govId: string;
  isDetailsKpi?: boolean;
}) {
  const { locale, lang } = useI18n();
  const { mutateAsync, isPending } = useCreateGovIndicator({ isDetailsKpi });

  const { data: availableIndicators, isPending: isLoadingIndicators } =
    useGetKPIs({ page: 1, pageSize: 1000, govId });

  const queryClient = useQueryClient();

  const { buttons } = locale.common.global;
  const { addIndicatorModal } = locale.user.govs.indicators;

  const { control, handleSubmit, reset } = useForm<GovIndicatorSchema>({
    mode: "all",
    resolver: zodResolver(govIndicatorSchema()),
    defaultValues: {
      name_ar: "",
      name_en: "",
      kpi_id: "",
    },
  });

  const indicatorOptions = useMemo(() => {
    return (
      availableIndicators?.data?.results?.map((indicator) => ({
        id: indicator?.id?.toString() || "",
        label:
          localize({
            object: indicator,
            lang,
            key: "name",
          }) || "",
        current_value: indicator?.current_value,
        unit: localize({
          object: indicator,
          lang,
          key: "unit",
        }),
      })) || []
    );
  }, [availableIndicators, lang]);

  const handleCreateIndicator = async (data: GovIndicatorSchema) => {
    const response = await mutateAsync({
      data,
      govId,
    });

    if (response?.success) {
      addToast({
        title: response?.message,
        color: "success",
      });

      if (props?.onClose) props?.onClose();
      reset();

      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetGovIndicators", govId],
        });
      }, 500);
    } else {
      addToast({
        title: response?.message,
        color: "danger",
      });
    }
  };

  return (
    <Modal size="2xl" placement="center" {...props}>
      <ModalContent
        className="px-4 py-2"
        as="form"
        onSubmit={handleSubmit(handleCreateIndicator)}
      >
        <ModalHeader>
          <p>{addIndicatorModal?.title}</p>
        </ModalHeader>

        <Divider />

        <ModalBody className="flex flex-col gap-3 overflow-y-scroll max-h-[60vh]">
          <MultilingualInput
            control={control}
            nameAr="name_ar"
            nameEn="name_en"
            label={addIndicatorModal?.name}
            inputType="input"
            isRequiredAr
            isRequiredEn
            defaultExpandedKeys={["lang"]}
          />

          <CustomSelect
            control={control}
            name="kpi_id"
            label={addIndicatorModal?.selectIndicator}
            placeholder={addIndicatorModal?.selectIndicatorPlaceholder}
            options={indicatorOptions}
            isLoading={isLoadingIndicators}
            labelPlacement="outside"
            renderItem={(option: {
              id: string;
              label: string;
              [key: string]: unknown;
            }) => {
              const currentValue = option.current_value as string | undefined;
              const unit = option.unit as string | undefined;

              return (
                <div className="flex items-center justify-between w-full">
                  <span className="text-start">{option.label}</span>
                  {currentValue && (
                    <span className="text-end text-gray-500 text-sm ms-2">
                      {Number(currentValue)?.toFixed(2)?.toLocaleString()}
                      {unit && <span className="ms-1">{unit}</span>}
                    </span>
                  )}
                </div>
              );
            }}
            renderValue={(items) => {
              const item = items[0];
              if (!item) return null;

              const selectedOption = indicatorOptions.find(
                (opt) => opt.id === item.key,
              );
              if (!selectedOption) return null;

              const currentValue = selectedOption.current_value as
                | string
                | undefined;
              const unit = selectedOption.unit as string | undefined;

              return (
                <div className="flex items-center justify-between w-full">
                  <span className="text-start">{selectedOption.label}</span>
                  {currentValue && (
                    <span className="text-end text-gray-500 text-sm ms-2">
                      {Number(currentValue)?.toFixed(2)?.toLocaleString()}
                      {unit && <span className="ms-1">{unit}</span>}
                    </span>
                  )}
                </div>
              );
            }}
          />
        </ModalBody>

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
