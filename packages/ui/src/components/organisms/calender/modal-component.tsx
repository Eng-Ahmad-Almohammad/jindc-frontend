"use client";
import { Uploader, useUploader } from "@js-empire/emperor-ui";
import { localize, useI18n } from "@workspace/i18n";
import { EventSchema } from "@workspace/schemas";
import { RecurrenceValue } from "@workspace/types";
import { Section, Topic } from "@workspace/types";
import {
  ColorPicker,
  CustomDropdown,
  MultilingualInput,
  RecurrenceCard,
} from "@workspace/ui";
import { Calendar, CalendarRange, RefreshCw, X } from "lucide-react";
import React from "react";
import { Control } from "react-hook-form";

const DROPDOWN_LABEL_MAX_LENGTH = 25;
function truncateLabel(
  label: string,
  maxLength = DROPDOWN_LABEL_MAX_LENGTH,
): string {
  if (!label || label.length <= maxLength) return label;
  return `${label.slice(0, maxLength)}...`;
}
interface ModalComponentProps {
  selectedDate: string;
  control: Control<EventSchema>;
  setValue: (name: string, value: any) => void;
  watch: (name: string) => any;
  topicOptions: Topic[];
  sectionOptions: Section[];
}
export function ModalComponent({
  selectedDate,
  control,
  setValue,
  watch,
  topicOptions,
  sectionOptions,
}: ModalComponentProps) {
  const { lang, locale } = useI18n();
  const { modal } = locale.common.calender;
  const formattedDate = selectedDate
    ? new Date(selectedDate).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";
  const uploaderProps = useUploader({
    labelId: "event-media-file",
    fileTypes: ["image"],
    isRequired: true,
    isMulti: false,
    maxCount: 1,
  });

  return (
    <div className="flex flex-col gap-4">
      {" "}
      <div className="flex flex-col">
        <h3 className=" my-2 flex items-center gap-2 border-b border-gray-5 pb-2">
          <CalendarRange className="size-6 text-primary" /> تاريخ الحدث
        </h3>
        {selectedDate && (
          <p className="text-sm text-gray-600 my-4 flex flex-col bg-gray-4 rounded-xl p-5 justify-center items-center gap-2">
            <span className="font-semibold text-primary">{formattedDate}</span>
          </p>
        )}
      </div>
      <h3 className="font-bold border-b border-gray-5 pb-2">اسم الحدث</h3>
      <MultilingualInput
        control={control}
        nameAr="name_ar"
        nameEn="name_en"
        label="Title"
        inputType="input"
        isRequiredAr
        isRequiredEn
        withAccordion={false}
        containerClassName="grid grid-cols-2 gap-3"
      />
      <ColorPicker
        control={control}
        name="event_color"
        label={modal.eventColor}
        description={modal.eventColor}
        onChange={(value: string) => setValue("event_color", value)}
      />
      <h3 className="font-bold border-b border-gray-5 pb-2">
        {modal.eventCategory}
      </h3>
      <div className="flex gap-2 justify-start">
        <CustomDropdown
          control={control}
          name="topic"
          label={modal.mainTopic}
          options={topicOptions.map((topic) => {
            const fullLabel =
              localize({ lang, key: "name", object: topic }) ?? "";
            return {
              id: topic?.id ?? "",
              label: truncateLabel(fullLabel),
            };
          })}
          onValueChange={() => setValue("section", null)}
        />
        <CustomDropdown
          control={control}
          name="section"
          label={modal.subTopic}
          options={sectionOptions.map((section) => {
            return {
              id: section?.id ?? "",
              label: truncateLabel(section?.name_ar ?? section?.name_en ?? ""),
            };
          })}
        />
      </div>
      <h3 className="font-bold border-b border-gray-5 pb-2">
        {modal.eventLocation}
      </h3>
      <MultilingualInput
        control={control}
        nameAr="place_ar"
        nameEn="place_en"
        label={modal.eventLocation}
        inputType="input"
        isRequiredAr
        isRequiredEn
        withAccordion={false}
        containerClassName="grid grid-cols-2 gap-3"
      />
      <h3 className="font-bold border-b border-gray-5 pb-2">وصف الحدث</h3>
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
      <h3 className="my-2 flex items-center border-b border-gray-5 pb-2 gap-2 font-bold">
        {modal.recurrence.title}
        <RefreshCw className="size-5 text-primary" aria-hidden />
      </h3>
      <RecurrenceCard
        recurrence={watch("recurrence")}
        setValue={setValue}
        watch={watch}
      />
      <h3 className="font-bold border-b border-gray-5 pb-2"> {modal.image}</h3>
      <Uploader
        {...uploaderProps}
        hideErrorMessage
        classNames={{
          listingItem: "border-2  border-dashed border-green-1",
          label: "h-[20vh]",
        }}
      />
    </div>
  );
}
