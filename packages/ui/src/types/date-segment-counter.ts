import { Lang } from "@workspace/i18n";
import { Dispatch, SetStateAction } from "react";

export type DateSegmentType = "day" | "month" | "year";

export type DateSegmentCounterProps = {
  value: number | string;
  label: string;
  lang: Lang;
  className?: string;
  onIncrement?: () => void;
  onDecrement?: () => void;
  disabled?: boolean;
  incrementDisabled?: boolean;
  decrementDisabled?: boolean;
};

export type DateCountersProps = {
  currentDate: Date;
  setCurrentDate: Dispatch<SetStateAction<Date>>;
  lang: Lang;
  className?: string;
  onDateChange?: (date: Date) => void;
};
