"use client";
import { Card, CardBody } from "@heroui/react";
import { RecurrenceValue } from "@workspace/types";
import { cn } from "@workspace/ui";
import { Calendar, X } from "lucide-react";
import React from "react";

const RECURRENCE_OPTIONS: Array<{
  value: RecurrenceValue;
  titleAr: string;
  subtitleAr: string;
  icon: React.ReactNode;
}> = [
  {
    value: "no_repeat",
    titleAr: "لا يوجد تكرار",
    subtitleAr: "حدث لمرة واحدة",
    icon: <X className="size-6 text-primary" />,
  },
  {
    value: "yearly",
    titleAr: "سنوي",
    subtitleAr: "يتكرر كل سنة",
    icon: <Calendar className="size-6 text-primary" />,
  },
  {
    value: "monthly",
    titleAr: "شهري",
    subtitleAr: "يتكرر كل شهر",
    icon: <Calendar className="size-6 text-primary" />,
  },
  {
    value: "quarterly",
    titleAr: "ربعي",
    subtitleAr: "يتكرر كل 3 أشهر",
    icon: <Calendar className="size-6 text-primary" />,
  },
];
interface RecurrenceCardProps {
  recurrence: RecurrenceValue;
  setValue: (name: "recurrence", value: RecurrenceValue) => void;

  watch: (name: "recurrence") => RecurrenceValue;
}

export function RecurrenceCard({
  recurrence,
  setValue,
  watch,
}: RecurrenceCardProps) {
  return (
    <div className="grid grid-cols-2 gap-3 py-2">
      {RECURRENCE_OPTIONS.map((option) => {
        const isSelected = watch("recurrence") === option.value;
        return (
          <Card
            key={option.value}
            shadow="sm"
            isPressable
            onPress={() =>
              setValue("recurrence", option.value as RecurrenceValue)
            }
            className={cn(
              "border transition-all duration-200",
              isSelected
                ? "border-green-1 bg-success-100"
                : "border-gray-200 bg-white",
            )}
          >
            <CardBody className="flex flex-col items-center justify-center gap-1 p-4">
              <span className="flex size-10 items-center justify-center rounded-full border border-gray-200 bg-white">
                {option.icon}
              </span>
              <p className="text-center text-sm font-medium">
                {option.titleAr}
              </p>
              <p className="text-center text-xs text-gray-600">
                {option.subtitleAr}
              </p>
            </CardBody>
          </Card>
        );
      })}
    </div>
  );
}
