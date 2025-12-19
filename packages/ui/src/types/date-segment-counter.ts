import { Lang } from "@workspace/i18n"
import { Dispatch } from "react";

export type DateSegmentType = "day" | "month" | "year";

export type DateSegmentCounterProps = {
  value: number | string;
  label: string;
  lang: Lang;
  className?: string;
  onIncrement?: () => void;
  onDecrement?: () => void;
};

export type DateCountersProps = {
  currentDate: Date;
  setCurrentDate: Dispatch<React.SetStateAction<Date>>;
  lang: Lang;
  className?: string;
  onDateChange?: (date: Date) => void;
};


