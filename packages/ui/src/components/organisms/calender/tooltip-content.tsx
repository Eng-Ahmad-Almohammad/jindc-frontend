"use client";

import { LangKey, localize, useI18n } from "@workspace/i18n";
import { CalendarEvent } from "@workspace/types";
import { CountdownTime } from "@workspace/types";
import { formatDateWithArabicMonths, getMonthAbbr } from "@workspace/utils";
import { format } from "date-fns";
import { Clock, MapPin } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

function useCountdown(targetTimestamp: number): CountdownTime {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = Date.now();
      const difference = targetTimestamp - now;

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

export function TooltipContent({ event }: { event: CalendarEvent }) {
  const { lang, locale } = useI18n();
  const eventDate = event.occurrence_date
    ? new Date(event.occurrence_date)
    : new Date(event.event_date);

  const countdown = useCountdown(eventDate.getTime());

  const title = localize({ lang, key: "name", object: event });
  const description = localize({ lang, key: "description", object: event });

  const topicObject =
    (event.topic_detail as CalendarEvent["topic_detail"]) ??
    (typeof event.topic === "object" && event.topic !== null
      ? event.topic
      : null);
  const sectionObject =
    (event.section_detail as CalendarEvent["section_detail"]) ??
    (typeof event.section === "object" && event.section !== null
      ? event.section
      : null);

  const topicName = topicObject
    ? localize({ lang, key: "name", object: topicObject })
    : null;
  const sectionName = sectionObject
    ? localize({ lang, key: "name", object: sectionObject })
    : null;

  const dayNum = eventDate.getDate();

  // Get month abbreviation based on language
  const monthAbbr =
    lang === LangKey.ARABIC
      ? getMonthAbbr(eventDate, "ar").toUpperCase()
      : format(eventDate, "MMM").toUpperCase();

  // Format date based on language
  const formattedDateTime =
    lang === LangKey.ARABIC
      ? formatDateWithArabicMonths(eventDate, "ar")
      : formatDateWithArabicMonths(eventDate, "en");

  const tooltip = locale.common.calender.tooltip;
  const eventFallbackLabel = locale.common.calender.eventFallbackLabel;

  return (
    <div className="w-[267px] bg-white dark:bg-dark-gray-2 rounded-lg overflow-hidden shadow-lg">
      {/* Header Image with Tags and Date Overlay */}
      <div className="relative w-full h-48">
        {event.image ? (
          <Image
            src={
              event.image.startsWith("http") ? event.image : `/${event.image}`
            }
            alt={title ?? event.name_en ?? event.name_ar ?? eventFallbackLabel}
            fill
            className="object-cover"
            unoptimized
          />
        ) : (
          <div
            className="w-full h-full"
            style={{ backgroundColor: event.event_color || "#3b82f6" }}
          />
        )}

        {/* Tags Overlay - Top Left */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2 z-10">
          {topicName && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold text-white bg-[#14b8a6]">
              {topicName}
            </span>
          )}
          {sectionName && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold text-white bg-[#84cc16]">
              {sectionName}
            </span>
          )}
        </div>

        {/* Date Indicator Overlay - Bottom Center */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 z-10">
          <div className="bg-[#fb923c] rounded-md px-4 py-2 shadow-md">
            <div className="text-center">
              <div className="text-2xl font-bold text-white leading-tight">
                {dayNum}
              </div>
              <div className="text-xs font-bold text-white uppercase leading-tight">
                {monthAbbr}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="pt-8 px-6 pb-4">
        {/* Title */}
        <h3 className="text-xl font-bold  text-center mb-2 leading-tight">
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className="text-sm  text-center mb-4 leading-relaxed">
            {description}
          </p>
        )}

        {/* Countdown Timer */}
        <div className="flex justify-center items-center gap-4 mb-4">
          <div className="text-center">
            <div className="text-2xl font-bold ">{countdown.seconds}</div>
            <div className="text-xs  mt-1">{tooltip.countdown.seconds}</div>
          </div>
          <div className="h-12 w-px bg-gray-300" />
          <div className="text-center">
            <div className="text-2xl font-bold ">{countdown.minutes}</div>
            <div className="text-xs  mt-1">{tooltip.countdown.minutes}</div>
          </div>
          <div className="h-12 w-px bg-gray-300 dark:bg-white" />
          <div className="text-center">
            <div className="text-2xl font-bold ">{countdown.hours}</div>
            <div className="text-xs  mt-1">{tooltip.countdown.hours}</div>
          </div>
          <div className="h-12 w-px bg-gray-300 dark:bg-white" />
          <div className="text-center">
            <div className="text-2xl font-bold ">{countdown.days}</div>
            <div className="text-xs  mt-1">{tooltip.countdown.days}</div>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-gray-200    my-4" />

        {/* Event Date and Time */}
        <div className="flex flex-col  gap-2 text-sm ">
          <div className="flex  gap-2">
            <Clock className="size-4 shrink-0" />
            <span>{formattedDateTime}</span>
          </div>
          <div className="flex  gap-2">
            <MapPin className="size-4 shrink-0" />
            <span>{localize({ lang, key: "place", object: event })}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
