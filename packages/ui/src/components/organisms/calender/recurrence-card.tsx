"use client";

import { Card, CardBody } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { RecurrenceValue } from "@workspace/types";
import { cn } from "@workspace/ui";
import { Calendar, X } from "lucide-react";
import React from "react";

const RECURRENCE_VALUES: RecurrenceValue[] = [
  "no_repeat",
  "yearly",
  "monthly",
  "quarterly",
];

const RECURRENCE_ICONS: Record<RecurrenceValue, React.ReactNode> = {
  no_repeat: <X className="size-6 text-primary" />,
  yearly: <Calendar className="size-6 text-primary" />,
  monthly: <Calendar className="size-6 text-primary" />,
  quarterly: <Calendar className="size-6 text-primary" />,
};

interface RecurrenceCardProps {
  setValue: (name: "recurrence", value: RecurrenceValue) => void;
  watch: (name: "recurrence") => RecurrenceValue;
}

export function RecurrenceCard({ setValue, watch }: RecurrenceCardProps) {
  const { locale } = useI18n();
  const { options, subtitles } = locale.common.calender.modal.recurrence;

  return (
    <div className="grid grid-cols-2 gap-3 py-2">
      {RECURRENCE_VALUES.map((value) => {
        const isSelected = watch("recurrence") === value;
        const title = options[value as keyof typeof options] ?? value;
        const subtitle = subtitles[value as keyof typeof subtitles] ?? "";
        return (
          <Card
            key={value}
            shadow="sm"
            isPressable
            onPress={() => setValue("recurrence", value)}
            className={cn(
              "border transition-all duration-200",
              isSelected
                ? "border-green-1 bg-success-100"
                : "border-gray-200 bg-white dark:bg-dark-gray-2",
            )}
          >
            <CardBody className="flex flex-col items-center justify-center gap-1 p-4">
              <span className="flex size-10 items-center justify-center rounded-full border border-gray-200 bg-white dark:bg-gray-800">
                {RECURRENCE_ICONS[value]}
              </span>
              <p className="text-center text-sm font-medium">{title}</p>
              <p className="text-center text-xs  dark:text-primary">
                {subtitle}
              </p>
            </CardBody>
          </Card>
        );
      })}
    </div>
  );
}
