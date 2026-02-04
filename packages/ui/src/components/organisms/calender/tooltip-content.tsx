"use client";

import { localize, useI18n } from "@workspace/i18n";
import { Event } from "@workspace/types";
import { CountdownTime, EventStatus } from "@workspace/types";
import { format } from "date-fns";
import { Clock } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

function useCountdown(targetDate: Date): CountdownTime {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const target = targetDate.getTime();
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
  }, [targetDate]);

  return timeLeft;
}

function getEventStatus(eventDate: Date): EventStatus {
  const now = new Date();
  const event = new Date(eventDate);

  // Assume event duration is 1 hour for simplicity
  const eventEnd = new Date(event);
  eventEnd.setHours(eventEnd.getHours() + 1);

  if (now < event) {
    return "startsIn";
  } else if (now >= event && now <= eventEnd) {
    return "inProgress";
  } else {
    return "expired";
  }
}

export function TooltipContent({ event }: { event: Event }) {
  const { lang, locale } = useI18n();
  const eventDate = event.occurrence_date
    ? new Date(event.occurrence_date)
    : new Date(event.event_date);

  const status = getEventStatus(eventDate);
  const countdown = useCountdown(eventDate);

  const title = localize({ lang, key: "name", object: event });
  const description = localize({ lang, key: "description", object: event });
  const topicName = event.topic
    ? localize({ lang, key: "name", object: event.topic })
    : null;
  const sectionName = event.section
    ? localize({ lang, key: "name", object: event.section })
    : null;

  const dayNum = eventDate.getDate();

  // Get month abbreviation based on language
  const monthAbbr =
    lang === "ar"
      ? eventDate.toLocaleDateString("ar", { month: "short" }).toUpperCase()
      : format(eventDate, "MMM").toUpperCase();

  // Format date based on language
  const dateLocale = lang === "ar" ? "ar-EG" : "en-US";
  const formattedDate = eventDate.toLocaleDateString(dateLocale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedDateTime = formattedDate;

  const tooltip = (
    locale.common.calender as typeof locale.common.calender & {
      tooltip?: {
        status: { startsIn: string; inProgress: string; expired: string };
        countdown: {
          days: string;
          hours: string;
          minutes: string;
          seconds: string;
        };
      };
    }
  ).tooltip ?? {
    status: {
      startsIn: lang === "ar" ? "يبدأ في" : "Starts in",
      inProgress: lang === "ar" ? "قيد التنفيذ" : "In progress",
      expired: lang === "ar" ? "منتهي" : "Expired",
    },
    countdown: {
      days: lang === "ar" ? "أيام" : "Days",
      hours: lang === "ar" ? "ساعات" : "Hours",
      minutes: lang === "ar" ? "دقائق" : "Minutes",
      seconds: lang === "ar" ? "ثواني" : "Seconds",
    },
  };

  return (
    <div className="w-[400px] bg-white rounded-lg overflow-hidden shadow-lg">
      {/* Header Image with Tags and Date Overlay */}
      <div className="relative w-full h-48">
        {event.image ? (
          <Image
            src={
              event.image.startsWith("http") ? event.image : `/${event.image}`
            }
            alt={title ?? event.name_en ?? event.name_ar ?? "Event"}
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
      <div className="pt-6 px-6 pb-4">
        {/* Title */}
        <h3 className="text-xl font-bold text-gray-800 text-center mb-2 leading-tight">
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className="text-sm text-gray-600 text-center mb-4 leading-relaxed">
            {description}
          </p>
        )}

        {/* Status Indicators */}
        <div className="flex justify-center gap-2 mb-4">
          <span
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              status === "startsIn"
                ? "bg-[#22c55e] text-white"
                : "bg-gray-200 text-gray-400"
            }`}
          >
            {tooltip.status.startsIn}
          </span>
          <span
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              status === "inProgress"
                ? "bg-[#22c55e] text-white"
                : "bg-gray-200 text-gray-400"
            }`}
          >
            {tooltip.status.inProgress}
          </span>
          <span
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              status === "expired"
                ? "bg-[#22c55e] text-white"
                : "bg-gray-200 text-gray-400"
            }`}
          >
            {tooltip.status.expired}
          </span>
        </div>

        {/* Countdown Timer */}
        {status === "startsIn" && (
          <div className="flex justify-center items-center gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">
                {countdown.days}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {tooltip.countdown.days}
              </div>
            </div>
            <div className="h-12 w-px bg-gray-300" />
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">
                {countdown.hours}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {tooltip.countdown.hours}
              </div>
            </div>
            <div className="h-12 w-px bg-gray-300" />
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">
                {countdown.minutes}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {tooltip.countdown.minutes}
              </div>
            </div>
            <div className="h-12 w-px bg-gray-300" />
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">
                {countdown.seconds}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {tooltip.countdown.seconds}
              </div>
            </div>
          </div>
        )}

        {/* Separator */}
        <div className="border-t border-gray-200 my-4" />

        {/* Event Date and Time */}
        <div className="flex items-center justify-center gap-2 text-sm text-gray-700">
          <Clock className="size-4 shrink-0" />
          <span>{formattedDateTime}</span>
        </div>
      </div>
    </div>
  );
}
