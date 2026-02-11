"use client";

import { Button, ModalFooter } from "@heroui/react";
import { Uploader } from "@js-empire/emperor-ui";
import { localize, useI18n } from "@workspace/i18n";
import { EventSchema } from "@workspace/schemas";
import { CalendarEvent, Topic } from "@workspace/types";
import {
  ColorPicker,
  CustomDropdown,
  MultilingualInput,
  RecurrenceCard,
} from "@workspace/ui";
import { formatDateWithWeekdayAndArabicMonths } from "@workspace/utils";
import { CalendarRange, RefreshCw } from "lucide-react";
import React, { useMemo } from "react";
import {
  Control,
  UseFormHandleSubmit,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";

const DROPDOWN_LABEL_MAX_LENGTH = 25;

function truncateLabel(
  label: string,
  maxLength = DROPDOWN_LABEL_MAX_LENGTH,
): string {
  if (!label || label.length <= maxLength) return label;
  return `${label.slice(0, maxLength)}...`;
}

interface EventFormContentProps {
  selectedDate?: string;
  event?: CalendarEvent | null;
  control: Control<EventSchema>;
  setValue: UseFormSetValue<EventSchema>;
  watch: UseFormWatch<EventSchema>;
  handleSubmit: UseFormHandleSubmit<EventSchema>;
  topicOptions: Topic[];
  uploaderProps: ReturnType<typeof import("@js-empire/emperor-ui").useUploader>;
  onSubmit: (data: EventSchema) => void | Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
  cancelLabel?: string;
  isEditMode?: boolean;
  isLoading?: boolean;
}

export function EventFormContent({
  selectedDate,
  event,
  control,
  setValue,
  watch,
  topicOptions,
  uploaderProps,
  onCancel,
  submitLabel,
  cancelLabel,
  isEditMode = false,
  isLoading = false,
}: EventFormContentProps) {
  const { lang, locale } = useI18n();
  const { modal } = locale.common.calender;
  const selectedTopicId = watch("topic");

  const sectionOptions = useMemo(() => {
    if (!selectedTopicId) return [];
    const topic = topicOptions.find(
      (t) => t.id === (selectedTopicId as string),
    );
    const sectionsList = topic?.sections ?? [];
    return sectionsList.map((section) => {
      const fullLabel =
        localize({ lang, key: "name", object: section }) ??
        section?.name_en ??
        section?.name_ar ??
        "";
      return {
        id: section?.id ?? "",
        label: truncateLabel(fullLabel),
      };
    });
  }, [topicOptions, selectedTopicId, lang]);

  // Determine the date to display
  const displayDate =
    isEditMode && event
      ? event.occurrence_date
        ? new Date(event.occurrence_date)
        : new Date(event.event_date)
      : selectedDate
        ? (() => {
            const parts = selectedDate.slice(0, 10).split("-").map(Number);
            const y = parts[0] ?? 0;
            const m = (parts[1] ?? 1) - 1;
            const d = parts[2] ?? 1;
            return new Date(y, m, d);
          })()
        : null;

  const formattedDate = displayDate
    ? formatDateWithWeekdayAndArabicMonths(displayDate, lang)
    : "";

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col">
          <h3 className=" my-2 flex items-center gap-2 border-b border-gray-5 pb-2">
            <CalendarRange className="size-6 text-primary" /> {modal.eventDate}
          </h3>
          {formattedDate && (
            <p className="text-sm text-gray-600 my-4 flex flex-col bg-gray-4 rounded-xl p-5 justify-center items-center gap-2">
              <span className="font-semibold text-primary">
                {formattedDate}
              </span>
            </p>
          )}
        </div>
        <h3 className="font-bold border-b border-gray-5 pb-2">
          {modal.eventTitle}
        </h3>
        <MultilingualInput
          withTitle={false}
          control={control}
          nameAr="name_ar"
          nameEn="name_en"
          label={modal.eventTitle}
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
          defaultValue="#10b981"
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
            options={sectionOptions}
            emptyContent={modal.noItems}
          />
        </div>
        <h3 className="font-bold border-b border-gray-5 pb-2">
          {modal.eventLocation}
        </h3>
        <MultilingualInput
          withTitle={false}
          control={control}
          nameAr="place_ar"
          nameEn="place_en"
          label={modal.eventLocation}
          inputType="input"
          isRequiredAr
          isRequiredEn
          withAccordion={false}
          containerClassName="grid grid-cols-2 gap-3  "
        />
        <h3 className="font-bold border-b border-gray-5 pb-2">
          {modal.eventDescription}
        </h3>
        <MultilingualInput
          withTitle={false}
          control={control}
          nameAr="description_ar"
          nameEn="description_en"
          label={modal.eventDescription}
          inputType="textarea"
          isRequiredAr
          isRequiredEn
          withAccordion={false}
        />
        <h3 className="my-2 flex items-center border-b border-gray-5 pb-2 gap-2 font-bold">
          {modal.recurrence.title}
          <RefreshCw className="size-5 text-primary" aria-hidden />
        </h3>
        <RecurrenceCard setValue={setValue} watch={watch} />
        <h3 className="font-bold border-b border-gray-5 pb-2">{modal.image}</h3>
        <Uploader
          {...uploaderProps}
          hideErrorMessage
          classNames={{
            listingItem: "border-2  border-dashed border-green-1",
            label: "h-[20vh]",
          }}
        />
        {isEditMode && event?.image && !uploaderProps?.files?.[0] && (
          <p className="text-sm text-gray-500 mt-2">
            {modal.currentImage}: {event.image}
          </p>
        )}
      </div>

      <ModalFooter>
        <Button color="primary" type="submit" isLoading={isLoading}>
          {submitLabel ?? (isEditMode ? modal.buttons.edit : modal.buttons.add)}
        </Button>

        <Button color="danger" type="button" variant="ghost" onPress={onCancel}>
          {cancelLabel ?? modal.buttons.cancel}
        </Button>
      </ModalFooter>
    </>
  );
}
