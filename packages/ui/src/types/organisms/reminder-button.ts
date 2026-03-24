import type { CalendarEvent } from "@workspace/types";

export type ReminderButtonProps = {
  label?: string;
  onPress?: () => void;
  isReminderOpen: boolean;
  setIsReminderOpen: (isOpen: boolean) => void;
  event: CalendarEvent;
};
