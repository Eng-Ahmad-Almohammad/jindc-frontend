import { CustomResponse } from "@workspace/api";
import {
  CalendarEvent,
  CreateEventPayload,
  CreateReminderPayload,
  Reminder,
} from "@workspace/types";
import { Dispatch, SetStateAction } from "react";

export type CreateEvent = {
  mutateAsync: (
    data: CreateEventPayload,
  ) => Promise<CustomResponse<CalendarEvent>>;
  isPending: boolean;
};

export type UpdateEvent = {
  mutateAsync: ({
    id,
    data,
  }: {
    id: string;
    data: Partial<CreateEventPayload>;
  }) => Promise<CustomResponse<CalendarEvent>>;
  isPending: boolean;
};

export type DeleteEvent = {
  mutateAsync: ({ id }: { id: string }) => Promise<CustomResponse<null>>;
  isPending: boolean;
};

export type CreateReminder = {
  mutateAsync: (
    data: CreateReminderPayload,
  ) => Promise<CustomResponse<Reminder>>;
  isPending: boolean;
};

export type DeleteReminder = {
  mutateAsync: ({ id }: { id: string }) => Promise<CustomResponse<null>>;
  isPending: boolean;
};

export type CalendarContextValue = {
  deletionIsOpen: boolean;
  deletionEventId: string | null;
  setDeletionIsOpen: Dispatch<SetStateAction<boolean>>;
  setDeletionEventId: Dispatch<SetStateAction<string | null>>;
  baseBackendApi: string;
  isAddEventModalOpen: boolean;
  setIsAddEventModalOpen: Dispatch<SetStateAction<boolean>>;
  selectedDateForAdd: string;
  setSelectedDateForAdd: Dispatch<SetStateAction<string>>;
  selectedEvent: CalendarEvent | null;
  setSelectedEvent: Dispatch<SetStateAction<CalendarEvent | null>>;
  eventsList: CalendarEvent[];
  setEventsList: Dispatch<SetStateAction<CalendarEvent[]>>;
  selectedDate: string;
  setSelectedDate: Dispatch<SetStateAction<string>>;
  allEvents: CalendarEvent[];
  setAllEvents: Dispatch<SetStateAction<CalendarEvent[]>>;
  createEvent?: CreateEvent;
  updateEvent?: UpdateEvent;
  deleteEvent?: DeleteEvent;
  createReminder?: CreateReminder;
  deleteReminder?: DeleteReminder;
};

export type CalendarProviderProps = {
  children: React.ReactNode;
  baseBackendApi: string;
  createEvent?: CreateEvent;
  updateEvent?: UpdateEvent;
  deleteEvent?: DeleteEvent;
  createReminder?: CreateReminder;
  deleteReminder?: DeleteReminder;
};
