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
import {
  CreateEventPayload,
  Event,
  QueryClient,
  RecurrenceValue,
} from "@workspace/types";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

import { EventFormContent } from "./event-form-content";

interface EditEventModalProps extends Omit<ModalProps, "children"> {
  baseBackendApi: string;
  onOpenChange: (open: boolean) => void;
  onUpdateEvent?: (
    id: string,
    payload: Partial<CreateEventPayload>,
  ) => Promise<{
    success: boolean;
    message?: string;
  }>;
  event: Event | null;
  queryClient?: QueryClient;
}

export function EditEventModal({
  baseBackendApi,
  isOpen,
  onOpenChange,
  onUpdateEvent,
  event,
  queryClient,
}: EditEventModalProps) {
  const { locale } = useI18n();
  const { modal, toasts } = locale.common.calender;

  const { control, handleSubmit, setValue, watch, reset } =
    useForm<EventSchema>({
      mode: "all",
      resolver: zodResolver(eventSchema({ locale })),
      defaultValues: {
        recurrence: "no_repeat",
      },
    });

  const { data: topics } = useGetTopics({
    BASE_BACKEND_API: baseBackendApi,
    withTree: true,
  });
  const topicOptions = topics?.data ?? [];

  const uploaderProps = useUploader({
    labelId: "event-media-file-edit",
    fileTypes: ["image"],
    isRequired: false,
    isMulti: false,
    maxCount: 1,
  });

  // Populate form when event changes
  useEffect(() => {
    if (event && isOpen) {
      const topicId =
        typeof event.topic === "object" && event.topic !== null
          ? event.topic.id
          : typeof event.topic === "string"
            ? event.topic
            : "";

      const sectionId =
        event.section && typeof event.section === "object"
          ? event.section.id
          : event.section && typeof event.section === "string"
            ? event.section
            : null;

      reset({
        name_ar: event.name_ar ?? "",
        name_en: event.name_en ?? "",
        description_ar: event.description_ar ?? "",
        description_en: event.description_en ?? "",
        place_ar: event.place_ar ?? "",
        place_en: event.place_en ?? "",
        topic: topicId,
        section: sectionId ?? null,
        recurrence: (event.recurrence as RecurrenceValue) ?? "no_repeat",
        event_color: event.event_color,
      });
    }
  }, [event, isOpen, reset]);

  const onSubmit = async (data: EventSchema) => {
    if (!event?.id) {
      addToast({
        title: locale.common.global.validation.requiredField,
        color: "danger",
      });
      return;
    }

    const imageFile = uploaderProps?.files?.[0]?.file;
    const eventDate = event.occurrence_date
      ? new Date(event.occurrence_date)
      : new Date(event.event_date);
    const event_date = eventDate.toISOString();

    const payload: Partial<CreateEventPayload> = {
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
      event_color: data.event_color,
    };

    // Only include image if a new one was uploaded
    if (imageFile) {
      payload.image = imageFile;
    }

    if (onUpdateEvent) {
      try {
        const response = await onUpdateEvent(event.id, payload);
        if (response?.success) {
          addToast({
            title: response?.message ?? toasts.updateSuccess,
            color: "success",
          });
          if (queryClient) {
            queryClient.invalidateQueries({ queryKey: ["GetEvents"] });
            if (queryClient.refetchQueries) {
              queryClient.refetchQueries({ queryKey: ["GetEvents"] });
            }
          }
          reset();
          onOpenChange(false);
        } else {
          addToast({
            title: response?.message ?? toasts.updateError,
            color: "danger",
          });
        }
      } catch (error) {
        console.error("Error updating event:", error);
        addToast({
          title: toasts.updateError,
          color: "danger",
        });
      }
    }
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
          <ModalHeader>{modal.title.editEvent}</ModalHeader>
          <ModalBody className="max-h-[75vh] overflow-y-scroll">
            <EventFormContent
              event={event}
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
              isEditMode={true}
              submitLabel={modal.buttons.edit}
              cancelLabel={modal.buttons.cancel}
            />
          </ModalBody>
        </form>
      </ModalContent>
    </Modal>
  );
}
