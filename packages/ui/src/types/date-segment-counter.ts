import { Lang } from "@workspace/i18n"

export type DateSegmentType = "day" | "month" | "year";

export type DateSegmentCounterLabels = {
  en: string;
  ar: string;
};

export type DateSegmentCounterProps = {
  value: number;
  label: DateSegmentCounterLabels;
  lang: Lang;
  className?: string;
};

export type DateCountersProps = {
  date: Date;
  lang: Lang;
  className?: string;
};


