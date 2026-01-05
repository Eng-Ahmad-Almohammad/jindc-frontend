"use client";

import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import React, { useEffect, useRef, useState } from "react";

export function Overview({
  description,
  className,
}: {
  description?: string;
  className?: string;
}) {
  const { locale } = useI18n();
  const { readMore, readLess } = locale.web.landingPage.overview;
  const [isExpanded, setIsExpanded] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);
  const { title } = locale.web.mainTopics;

  useEffect(() => {
    if (textRef.current) {
      // Calculate height for 2 lines: line-height is 1.5em, so 2 lines = 3em
      // Base font size is typically 16px, so 3em = 48px
      const twoLinesHeight =
        parseFloat(getComputedStyle(textRef.current).lineHeight) * 4;
      const actualHeight = textRef.current.scrollHeight;
      console.log(actualHeight, twoLinesHeight);
      setShowButton(actualHeight > twoLinesHeight);
    }
  }, [description]);

  return (
    <div
      className={cn(
        "bg-gray-4 rounded-lg  w-full",
        "dark:bg-gray-8",
        className,
      )}
    >
      <h2 className="text-2xl font-bold text-gray-1 dark:text-gray-6 mb-4">
        {title}
      </h2>
      <p
        ref={textRef}
        className="text-base text-gray-1  dark:text-gray-6 leading-relaxed"
        style={
          !isExpanded
            ? {
                overflow: "hidden",
                maxHeight: "5em", // 2.5 lines (1.5em line-height * 2.5)
              }
            : undefined
        }
      >
        {description}
        {isExpanded && showButton && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-green-2 underline px-2 ml-1 hover:text-green-1 transition-colors mt-1"
            type="button"
          >
            {isExpanded ? readLess : readMore}
          </button>
        )}
      </p>
      {!isExpanded && showButton && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-green-2 underline px-2 ml-1 hover:text-green-1 transition-colors mt-1"
          type="button"
        >
          {isExpanded ? readLess : readMore}
        </button>
      )}
    </div>
  );
}
