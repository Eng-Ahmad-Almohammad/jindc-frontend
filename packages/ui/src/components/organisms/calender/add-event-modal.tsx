"use client";

import {
  Button,
  Card,
  CardBody,
  Divider,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalProps,
} from "@heroui/react";
import { CustomDropdown, MultilingualInput, cn } from "@workspace/ui";
import { Calendar, CalendarRange, RefreshCw, X } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";

export const RECURRENCE_VALUES = {
  NONE: "NONE",
  ANNUAL: "ANNUAL",
  MONTHLY: "MONTHLY",
  QUARTERLY: "QUARTERLY",
} as const;

export type RecurrenceValue =
  (typeof RECURRENCE_VALUES)[keyof typeof RECURRENCE_VALUES];

const RECURRENCE_OPTIONS: Array<{
  value: RecurrenceValue;
  titleAr: string;
  subtitleAr: string;
  icon: React.ReactNode;
}> = [
  {
    value: RECURRENCE_VALUES.NONE,
    titleAr: "لا يوجد تكرار",
    subtitleAr: "حدث لمرة واحدة",
    icon: <X className="size-6 text-primary" />,
  },
  {
    value: RECURRENCE_VALUES.ANNUAL,
    titleAr: "سنوي",
    subtitleAr: "يتكرر كل سنة",
    icon: <Calendar className="size-6 text-primary" />,
  },
  {
    value: RECURRENCE_VALUES.MONTHLY,
    titleAr: "شهري",
    subtitleAr: "يتكرر كل شهر",
    icon: <Calendar className="size-6 text-primary" />,
  },
  {
    value: RECURRENCE_VALUES.QUARTERLY,
    titleAr: "ربعي",
    subtitleAr: "يتكرر كل 3 أشهر",
    icon: <Calendar className="size-6 text-primary" />,
  },
];

interface AddEventFormValues {
  title_ar?: string;
  title_en?: string;
  category?: string;
  description_ar?: string;
  description_en?: string;
  recurrence: RecurrenceValue;
}

interface AddEventModalProps extends Omit<ModalProps, "children"> {
  onOpenChange: (open: boolean) => void;
  selectedDate?: string;
}

export function AddEventModal({
  isOpen,
  onOpenChange,
  selectedDate,
}: AddEventModalProps) {
  const formattedDate = selectedDate
    ? new Date(selectedDate).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const { control, handleSubmit, setValue, watch } =
    useForm<AddEventFormValues>({
      defaultValues: { recurrence: RECURRENCE_VALUES.NONE },
    });

  const recurrence = watch("recurrence");

  const onSubmit = (data: AddEventFormValues) => {
    console.log(data);
  };

  return (
    <Modal
      placement="center"
      size="3xl"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
    >
      <ModalContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <ModalHeader>اضافة حدث</ModalHeader>
          <ModalBody className="max-h-[80vh] overflow-y-scroll">
            <div className="flex flex-col ">
              <h3 className=" my-2 flex items-center gap-2">
                <CalendarRange className="size-6 text-primary" /> تاريخ الحدث
              </h3>
              <Divider />
              {selectedDate && (
                <p className="text-sm text-gray-600 my-4 flex flex-col bg-gray-4 rounded-xl p-5 justify-center items-center gap-2">
                  <span className="font-semibold text-primary">
                    {formattedDate}
                  </span>
                </p>
              )}
            </div>
            <div className="flex flex-col border-b border-gray-5 pb-2 gap-2 justify-start">
              <h3 className="font-bold">اسم الحدث</h3>
            </div>
            <MultilingualInput
              control={control}
              nameAr="title_ar"
              nameEn="title_en"
              label="Title"
              inputType="input"
              isRequiredAr
              isRequiredEn
              withAccordion={false}
              containerClassName="flex-row"
            />
            <div className="flex flex-col border-b border-gray-5 pb-2 gap-2 justify-start">
              <h3 className="font-bold">تصنيف الحدث</h3>
            </div>
            <div className="flex gap-2 justify-start">
              <CustomDropdown
                control={control}
                name="category"
                label="الموضوع الرئيسي"
                options={[]}
              />
              <CustomDropdown
                control={control}
                name="category"
                label="الموضوع الفرعي"
                options={[]}
              />
            </div>
            <div className="flex flex-col border-b border-gray-5 pb-2 gap-2 justify-start">
              <h3 className="font-bold">موقع الحدث</h3>
            </div>
            <MultilingualInput
              control={control}
              nameAr="description_ar"
              nameEn="description_en"
              label="وصف الحدث"
              inputType="input"
              isRequiredAr
              isRequiredEn
              withAccordion={false}
              containerClassName="flex-row"
            />
            <div className="flex flex-col border-b border-gray-5 pb-2 gap-2 justify-start">
              <h3 className="font-bold">وصف الحدث</h3>
            </div>
            <MultilingualInput
              control={control}
              nameAr="description_ar"
              nameEn="description_en"
              label="وصف الحدث"
              inputType="textarea"
              isRequiredAr
              isRequiredEn
              withAccordion={false}
            />
            <div className="flex flex-col border-b border-gray-5 pb-2 gap-2 justify-start">
              <h3 className="my-2 flex items-center gap-2 font-bold">
                تكرار الحدث
                <RefreshCw className="size-5 text-primary" aria-hidden />
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3 py-2">
              {RECURRENCE_OPTIONS.map((option) => {
                const isSelected = recurrence === option.value;
                return (
                  <Card
                    key={option.value}
                    shadow="sm"
                    isPressable
                    onPress={() => setValue("recurrence", option.value)}
                    className={cn(
                      "border transition-all duration-200",
                      isSelected
                        ? "border-success bg-success-100"
                        : "border-gray-200 bg-white",
                    )}
                  >
                    <CardBody className="flex flex-col items-center justify-center gap-1 p-4">
                      <span className="flex size-10 items-center justify-center rounded-full border border-gray-200 bg-white">
                        {option.icon}
                      </span>
                      <p className="text-center text-sm font-medium">
                        {option.titleAr}
                      </p>
                      <p className="text-center text-xs text-gray-600">
                        {option.subtitleAr}
                      </p>
                    </CardBody>
                  </Card>
                );
              })}
            </div>
          </ModalBody>
          <ModalFooter>
            <Button
              color="primary"
              type="submit"
              onPress={() => {
                handleSubmit(onSubmit);
              }}
            >
              اضافة
            </Button>
            <Button
              color="danger"
              type="button"
              variant="ghost"
              onPress={() => onOpenChange(false)}
            >
              الغاء
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
