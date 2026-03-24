export type ReminderOffset = "one_day_before" | "one_week_before";

export type CreateReminderPayload = {
  calendar_event: string;
  reminder_offset: ReminderOffset;
};

export type Reminder = {
  id: string;
  calendar_event: string;
  reminder_offset: ReminderOffset;
  created_at?: string;
  updated_at?: string;
};

export type ReminderListItem = Reminder & {
  calendar_event_detail?: Record<string, unknown> | null;
  reminder_offset_display?: string;
};

export type GetMyRemindersParams = {
  limit?: number;
  offset?: number;
};

