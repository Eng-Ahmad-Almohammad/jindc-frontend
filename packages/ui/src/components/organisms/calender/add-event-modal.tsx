"use client";

import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalProps,
  addToast,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUploader } from "@js-empire/emperor-ui";
import { useGetTopics } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { EventSchema, eventSchema } from "@workspace/schemas";
import { CreateEventPayload, RecurrenceValue } from "@workspace/types";
import React from "react";
import { useForm } from "react-hook-form";

import { EventFormContent } from "./event-form-content";

const DEFAULT_EVENT_COLOR = "#10b981";

interface AddEventModalProps extends Omit<ModalProps, "children"> {
  baseBackendApi: string;
  onOpenChange: (open: boolean) => void;
  onCreateEvent?: (payload: CreateEventPayload) => Promise<void>;
  selectedDate?: string;
}

export function AddEventModal({
  baseBackendApi,
  isOpen,
  onOpenChange,
  onCreateEvent,
  selectedDate,
}: AddEventModalProps) {
  const { locale } = useI18n();
  const { control, handleSubmit, setValue, watch, reset } =
    useForm<EventSchema>({
      mode: "all",
      resolver: zodResolver(eventSchema({ locale })),
      defaultValues: {
        recurrence: "no_repeat",
        event_color: DEFAULT_EVENT_COLOR,
      },
    });
  const { modal } = locale.common.calender;
  const { data: topics } = useGetTopics({
    BASE_BACKEND_API: baseBackendApi,
  });
  const topicOptions = topics?.data ?? [];
  console.log(topicOptions);
  const uploaderProps = useUploader({
    labelId: "event-media-file",
    fileTypes: ["image"],
    isRequired: true,
    isMulti: false,
    maxCount: 1,
  });

  const onSubmit = async (data: EventSchema) => {
    const imageFile = uploaderProps?.files?.[0]?.file;
    if (!imageFile) {
      addToast({
        title: locale.common.global.validation.requiredField,
        color: "danger",
      });
      return;
    }
    if (!selectedDate) {
      addToast({
        title: locale.common.global.validation.requiredField,
        color: "danger",
      });
      return;
    }
    const eventDate = new Date(selectedDate);
    const event_date = eventDate.toISOString();
    const payload: CreateEventPayload = {
      event_date,
      name_ar: data.name_ar,
      name_en: data.name_en,
      topic: data.topic,
      section: data.section ?? null,
      description_ar: data.description_ar,
      description_en: data.description_en,
      place_ar: data.place_ar,
      place_en: data.place_en,
      recurrence: data.recurrence as RecurrenceValue,
      event_color: data.event_color ?? DEFAULT_EVENT_COLOR,
      image: imageFile,
    };
    if (onCreateEvent) {
      await onCreateEvent(payload);
      reset();
      onOpenChange(false);
    }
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
          <ModalHeader>{modal.title.addEvent}</ModalHeader>
          <ModalBody className="max-h-[75vh] overflow-y-scroll">
            <EventFormContent
              selectedDate={selectedDate}
              control={control}
              setValue={setValue}
              watch={watch}
              handleSubmit={handleSubmit}
              topicOptions={topicOptions}
              uploaderProps={uploaderProps}
              onSubmit={onSubmit}
              onCancel={() => {
                reset();
                onOpenChange(false);
              }}
              isEditMode={false}
            />
          </ModalBody>
        </form>
      </ModalContent>
    </Modal>
  );
}
