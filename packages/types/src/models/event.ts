import { Section } from "./sections";
import { Topic } from "./topics";
import type { Reminder } from "./reminder";

export type CalendarEvent = {
  id: string;
  event_date: string;
  name_ar: string;
  name_en: string;
  topic: string | Topic;
  topic_detail?: Topic | null;
  section: string | Section | null;
  section_detail?: Section | null;
  description_ar: string;
  description_en: string;
  place_ar: string;
  place_en: string;
  recurrence: string;
  event_color: string;
  image: string;
  created_at: Date;
  updated_at: Date;
  occurrence_date: Date;
  /** Citizen reminder (if set) */
  reminder?: Reminder | null;
};

export type RecurrenceValue = "no_repeat" | "yearly" | "monthly" | "quarterly";

export type CreateEventPayload = {
  event_date: string;
  name_ar: string;
  name_en: string;
  topic: string;
  section: string | null;
  description_ar: string;
  description_en: string;
  place_ar: string;
  place_en: string;
  recurrence: RecurrenceValue;
  event_color: string;
  image: File;
};

export type EventStatus = "startsIn" | "inProgress" | "expired";

export type CountdownTime = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export type DisplayEvent = {
  id: string;
  title: string;
  start: string;
  backgroundColor: string;
  borderColor: string;
  extendedProps: CalendarEvent & { description: string };
};

export type QueryClient = {
  invalidateQueries: (options: {
    queryKey: string[];
  }) => void | Promise<unknown>;
  refetchQueries?: (options: { queryKey: string[] }) => void | Promise<unknown>;
};
