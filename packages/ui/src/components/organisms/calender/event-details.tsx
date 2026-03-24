"use client";
import { Lang, Locale, localize } from "@workspace/i18n";
import { CalendarEvent } from "@workspace/types";
import { CountdownTime } from "@workspace/types";
import { ReminderButton } from "@workspace/ui";
import Image from "next/image";
import React, { useEffect, useState } from "react";

function useCountdown(targetDate: Date): CountdownTime {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Use timestamp to avoid infinite loops from Date object reference changes
  const targetTimestamp = targetDate.getTime();

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const target = targetTimestamp;
      const difference = target - now;

      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        ),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      };
    };

    setTimeLeft(calculateTimeLeft());

    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, [targetTimestamp]);

  return timeLeft;
}

export function EventDetails({
  event,
  locale,
  lang,
  isReadOnly,
  isLoggedIn = false,
}: {
  event: CalendarEvent;
  locale: Locale;
  lang: "ar" | "en";
  isReadOnly?: boolean;
  isLoggedIn?: boolean;
}) {
  const { eventDescription } = locale.common.calender.modal;
  const eventFallbackLabel = locale.common.calender.eventFallbackLabel;
  const { reminder } = locale.common.calender.actions;
  const [isReminderOpen, setIsReminderOpen] = useState(false);
  const eventDate = event.occurrence_date
    ? new Date(event.occurrence_date)
    : new Date(event.event_date);

  const countdown = useCountdown(eventDate);
  const { days, hours, minutes, seconds } =
    locale.common.calender.tooltip.countdown;
  console.log("event", event);
  const countdownItems = [
    {
      label: seconds,
      value: countdown.seconds,
    },
    {
      label: minutes,
      value: countdown.minutes,
    },
    {
      label: hours,
      value: countdown.hours,
    },
    {
      label: days,
      value: countdown.days,
    },
  ];

  return (
    <div className="w-full">
      <div className="relative h-[60vh] w-full overflow-hidden rounded-xl">
        <Image
          src={event.image.startsWith("http") ? event.image : `/${event.image}`}
          alt={event.name_ar ?? event.name_en ?? eventFallbackLabel}
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      {/* Countdown pill under the image */}
      <div className="mt-4 flex justify-center">
        <div className="flex items-center gap-6 rounded-full bg-[#d9d9d9]/90 px-10 py-3 shadow-lg">
          {countdownItems.map((item) => (
            <div className="flex flex-col items-center" key={item.label}>
              <span className="text-2xl font-bold text-gray-900">
                {item.value}
              </span>
              <span className="text-xs text-gray-700">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="text-start">
        <h3 className="text-2xl font-bold text-gray-800  mb-2 leading-tight">
          {eventDescription}
        </h3>
        <p className="text-xl font-medium text-gray-800  mb-2 leading-tight">
          {localize({ lang: lang as Lang, key: "description", object: event })}
        </p>
        {isReadOnly && isLoggedIn && (
          <ReminderButton
            label={reminder}
            onPress={() => setIsReminderOpen(true)}
            isReminderOpen={isReminderOpen}
            setIsReminderOpen={setIsReminderOpen}
            event={event}
          />
        )}
      </div>
    </div>
  );
}
