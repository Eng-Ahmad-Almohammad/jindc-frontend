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
  CalendarEvent,
  CreateEventPayload,
  RecurrenceValue,
} from "@workspace/types";
import { EventFormContent } from "@workspace/ui";
import { isUpdateSubmitDisabled } from "@workspace/utils";
import React, { useEffect, useState } from "react";
import {
  Control,
  UseFormSetValue,
  UseFormWatch,
  useForm,
} from "react-hook-form";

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
  event: CalendarEvent | null;
}

export function EditEventModal({
  baseBackendApi,
  isOpen,
  onOpenChange,
  onUpdateEvent,
  event,
}: EditEventModalProps) {
  const { locale } = useI18n();
  const { modal, toasts } = locale.common.calender;

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { isDirty, isValid },
  } = useForm({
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

  const [removeImage, setRemoveImage] = useState(false);

  const uploaderProps = useUploader({
    labelId: "event-media-file-edit",
    fileTypes: ["image"],
    isRequired: false,
    isMulti: true,
    maxCount: 1,
    // 5 MB in kilobytes (library expects KB)
    maxFileSize: 1024 * 5,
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

  const handleClose = () => {
    reset();
    setRemoveImage(false);
    uploaderProps.setFiles([]);
    onOpenChange(false);
  };

  const onSubmit = async (data: EventSchema) => {
    if (!event?.id) {
      addToast({
        title: locale.common.global.validation.requiredField,
        color: "danger",
      });
      return;
    }

    const imageFile = uploaderProps?.files?.[0]?.file;

    // Require an image in edit mode similar to create mode:
    // - If the event currently has no image, or
    // - The user chose to delete the existing image,
    // then a new image must be uploaded.
    if ((!event.image || removeImage) && !imageFile) {
      addToast({
        title: locale.common.global.validation.requiredField,
        color: "danger",
      });
      return;
    }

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
    // Signal to remove existing image when user clicked "Delete image".
    // NOTE: updateEvent mutation builds FormData and ignores booleans, so send as string.
    if (removeImage && !imageFile) {
      (payload as Record<string, unknown>).delete_image = "true";
    }

    if (onUpdateEvent) {
      try {
        const response = await onUpdateEvent(event.id, payload);
        if (response?.success) {
          reset();
          setRemoveImage(false);
          uploaderProps.setFiles([]);
          onOpenChange(false);
        }
        // handleUpdateEvent already shows error toast on failure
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
  const eventForForm = removeImage ? { ...event, image: "" } : event;

  const hasImageChange =
    removeImage || Boolean(uploaderProps.files?.[0]?.file);

  const submitDisabled = isUpdateSubmitDisabled({
    isEditMode: true,
    hasUnsavedChanges: isDirty || hasImageChange,
    isValid,
    isPending: false,
  });

  return (
    <Modal
      placement="center"
      size="3xl"
      isOpen={isOpen}
      onOpenChange={(open) => {
        // Only allow closing via explicit handler (Cancel/X button)
        // Prevent backdrop clicks from closing the modal
        if (!open) {
          handleClose();
        }
      }}
      isDismissable={false}
    >
      <ModalContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <ModalHeader>{modal.title.editEvent}</ModalHeader>
          <ModalBody className="max-h-[75vh] overflow-y-scroll">
            <EventFormContent
              event={eventForForm}
              control={control as Control<EventSchema>}
              setValue={setValue as UseFormSetValue<EventSchema>}
              watch={watch as UseFormWatch<EventSchema>}
              handleSubmit={handleSubmit}
              topicOptions={topicOptions}
              uploaderProps={uploaderProps}
              onSubmit={onSubmit}
              onCancel={handleClose}
              isEditMode={true}
              isSubmitDisabled={submitDisabled}
              submitLabel={modal.buttons.edit}
              cancelLabel={modal.buttons.cancel}
              onDeleteImage={() => {
                setRemoveImage(true);
                uploaderProps.setFiles([]);
              }}
              getImageDownloadUrl={(img) =>
                img.startsWith("http")
                  ? img
                  : `${baseBackendApi.replace(/\/$/, "")}/${img.replace(/^\//, "")}`
              }
            />
          </ModalBody>
        </form>
      </ModalContent>
    </Modal>
  );
}
