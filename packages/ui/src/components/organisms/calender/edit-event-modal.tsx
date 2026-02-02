"use client";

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
import { Event } from "@workspace/types";
import { CustomDropdown, MultilingualInput } from "@workspace/ui";
import { CalendarRange } from "lucide-react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

interface EditEventModalProps extends Omit<ModalProps, "children"> {
  onOpenChange: (open: boolean) => void;
  event: Event | null;
}

export function EditEventModal({
  isOpen,
  onOpenChange,
  event,
}: EditEventModalProps) {
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      title_ar: "",
      title_en: "",
      description_ar: "",
      description_en: "",
      place_ar: "",
      place_en: "",
      category: "",
    },
  });

  useEffect(() => {
    if (event && isOpen) {
      reset({
        title_ar: event.name_ar ?? "",
        title_en: event.name_en ?? "",
        description_ar: event.description_ar ?? "",
        description_en: event.description_en ?? "",
        place_ar: event.place_ar ?? "",
        place_en: event.place_en ?? "",
        category:
          typeof event.topic === "object" && event.topic !== null
            ? ((event.topic as { id?: string }).id ?? "")
            : "",
      });
    }
  }, [event, isOpen, reset]);

  const rawDate = event?.occurrence_date ?? event?.event_date;
  const eventDate = rawDate
    ? new Date(rawDate as string | number | Date).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const onSubmit = (data: Record<string, unknown>) => {
    console.log("Edit event", data);
    onOpenChange(false);
  };

  if (!event) return null;

  return (
    <Modal
      placement="center"
      size="3xl"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
    >
      <ModalContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <ModalHeader>تعديل حدث</ModalHeader>
          <ModalBody className="max-h-[80vh] overflow-y-scroll">
            <div className="flex flex-col ">
              <h3 className=" my-2 flex items-center gap-2">
                <CalendarRange className="size-6 text-primary" /> تاريخ الحدث
              </h3>
              <Divider />
              {eventDate && (
                <p className="text-sm text-gray-600 my-4 flex flex-col bg-gray-4 rounded-xl p-5 justify-center items-center gap-2">
                  <span className="font-semibold text-primary">
                    {eventDate}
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
              nameAr="place_ar"
              nameEn="place_en"
              label="موقع الحدث"
              inputType="input"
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
          </ModalBody>
          <ModalFooter>
            <Button color="primary" type="submit">
              تعديل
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
