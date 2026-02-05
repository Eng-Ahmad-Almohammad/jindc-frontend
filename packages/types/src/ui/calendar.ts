import { RecurrenceValue } from "@workspace/types";

export type GetEventsParams = {
  from_date?: string; // ISO DateTime string
  to_date?: string; // ISO DateTime string
  search?: string;
  topic?: string; // Topic ID
  section?: string; // Section ID
  recurrence?: RecurrenceValue;
};
