"use client";

import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  addToast,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUploader } from "@js-empire/emperor-ui";
import { useQueryClient } from "@tanstack/react-query";
import { useGetTopics } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { EventSchema, eventSchema } from "@workspace/schemas";
import { CalendarEvent, CreateEventPayload } from "@workspace/types";
import { EventFormContent, useCalendarContext } from "@workspace/ui";
import { normalizeDate } from "@workspace/utils";
import { UploadCloud } from "lucide-react";
import React from "react";
import {
  Control,
  UseFormSetValue,
  UseFormWatch,
  useForm,
} from "react-hook-form";

const CREATE_EVENT_FORM_DEFAULTS: EventSchema = {
  name_ar: "",
  name_en: "",
  description_ar: "",
  description_en: "",
  place_ar: "",
  place_en: "",
  topic: "",
  section: null,
  recurrence: "no_repeat",
  event_color: "#10b981",
};

export function CreateEventComponent() {
  const { locale } = useI18n();
  const {
    baseBackendApi,
    isAddEventModalOpen,
    setIsAddEventModalOpen,
    selectedDateForAdd,
    setSelectedDateForAdd,
    setAllEvents,
    setEventsList,
    selectedDate,
    createEvent,
  } = useCalendarContext();
  const queryClient = useQueryClient();

  const { modal } = locale.common.calender;

  const { uploader } = locale.common.calender;

  const { control, handleSubmit, setValue, watch, reset, clearErrors } =
    useForm({
      mode: "all",
      resolver: zodResolver(eventSchema({ locale })),
      defaultValues: CREATE_EVENT_FORM_DEFAULTS,
    });

  const { data: topics } = useGetTopics({
    BASE_BACKEND_API: baseBackendApi,
    withTree: true,
  });

  const topicOptions = topics?.data ?? [];
  const uploaderMainText = uploader.mainText;
  const uploaderHelpText = uploader.extensions;

  const uploaderProps = useUploader({
    labelId: "event-media-file",
    fileTypes: ["image"],
    isRequired: true,
    isMulti: false,
    maxCount: 1,
    // 5 MB in kilobytes (library expects KB)
    maxFileSize: 1024 * 5,
    labelContent: (
      <div className="pointer-events-none flex size-full flex-col items-center justify-center gap-2 rounded-md border border-dashed bg-primary/10 px-2 py-8 text-xs">
        <UploadCloud className="size-10 text-primary" />
        <p className="font-bold">{uploaderMainText}</p>
        <p className="opacity-70">{uploaderHelpText}</p>
      </div>
    ),
  });

  const resetCreateEventForm = () => {
    reset(CREATE_EVENT_FORM_DEFAULTS);
    clearErrors();
    uploaderProps.setFiles([]);
  };

  const handleClose = () => {
    resetCreateEventForm();
    setIsAddEventModalOpen(false);
    setSelectedDateForAdd("");
  };

  const onSubmit = async (data: EventSchema) => {
    const imageFile = uploaderProps?.files?.[0]?.file;

    if (!imageFile) {
      addToast({
        title: locale.common.global.validation.requiredField,
        color: "danger",
      });
      return;
    }

    if (!selectedDateForAdd) {
      addToast({
        title: locale.common.global.validation.requiredField,
        color: "danger",
      });
      return;
    }

    const eventDate = new Date(selectedDateForAdd);
    const event_date = eventDate.toISOString();

    const response = await createEvent?.mutateAsync({
      event_date,
      ...data,
      event_color: data.event_color ?? "#10b981",
      image: imageFile,
    } as CreateEventPayload);

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setTimeout(async () => {
        await queryClient.invalidateQueries({ queryKey: ["GetEvents"] });
      }, 500);

      resetCreateEventForm();
      setIsAddEventModalOpen(false);
      setSelectedDateForAdd("");

      const createdEvent =
        ((response.data ?? response.results) as CalendarEvent | null) ?? null;

      if (createdEvent) {
        setAllEvents((prev) => [...prev, createdEvent]);
        setEventsList((prev) => {
          const createdDate = normalizeDate(
            (createdEvent as unknown as { occurrence_date?: string | Date })
              .occurrence_date ?? createdEvent.event_date,
          );
          if (selectedDate && createdDate === selectedDate) {
            return [...prev, createdEvent];
          }
          return prev;
        });
      }
    }
  };

  return (
    <Modal
      placement="center"
      size="3xl"
      isOpen={isAddEventModalOpen}
      onOpenChange={(open) => {
        if (!open) {
          resetCreateEventForm();
          setIsAddEventModalOpen(false);
          setSelectedDateForAdd("");
        }
      }}
      isDismissable={false}
    >
      <ModalContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <ModalHeader>{modal.title.addEvent}</ModalHeader>

          <ModalBody className="max-h-[75vh] overflow-y-scroll">
            <EventFormContent
              isLoading={createEvent?.isPending}
              selectedDate={selectedDateForAdd}
              control={control as Control<EventSchema>}
              setValue={setValue as UseFormSetValue<EventSchema>}
              watch={watch as UseFormWatch<EventSchema>}
              handleSubmit={handleSubmit}
              topicOptions={topicOptions}
              uploaderProps={uploaderProps}
              onSubmit={onSubmit}
              onCancel={handleClose}
              isEditMode={false}
            />
          </ModalBody>
        </form>
      </ModalContent>
    </Modal>
  );
}
