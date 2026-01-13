"use client";

import { useGetTreeRange } from "@/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import Link from "next/link";
import React from "react";

export function MainTopicsContent() {
  const { data } = useGetTreeRange({ from: 1, to: 2 });
  const { lang, locale } = useI18n();

  // Ensure data is an array and filter to only Topic types
  const topics = Array.isArray(data) ? (data as Topic[]) : [];

  return (
    <section className="grid grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-9">
      {topics.map(({ id, sections, children_hierarchy, ...topic }) => {
        // Use sections from API response, fallback to children_hierarchy for backward compatibility
        const sectionsList = sections || children_hierarchy || [];
        const topicId = id;
        const displayedSections = sectionsList.slice(0, 4);
        const hasMoreSections = sectionsList.length > 4;

        return (
          <div key={id} className="flex flex-col gap-3 text-lg">
            <h3 className="font-bold">
              <Link
                href={`/${lang}/topic/${topicId}`}
                className="hover:bg-white/80 transition-colors rounded px-2 py-1 -mx-2 -my-1"
              >
                {localize({
                  object: topic,
                  lang,
                  key: "name",
                })}
              </Link>
            </h3>

            <ul className="flex flex-col gap-2">
              {displayedSections.map(({ id: sectionId, ...section }) => (
                <li key={sectionId}>
                  <Link
                    href={`/${lang}/topic/${topicId}/${sectionId}`}
                    className="opacity-80 hover:bg-white/80 transition-colors rounded px-2 py-1 -mx-2 -my-1 inline-block"
                  >
                    {localize({
                      object: section,
                      lang,
                      key: "name",
                    })}
                  </Link>
                </li>
              ))}
              {hasMoreSections && (
                <li>
                  <Link
                    href={`/${lang}/topic/${topicId}`}
                    className="opacity-80 hover:bg-white/80 transition-colors rounded px-2 py-1 -mx-2 -my-1 inline-block text-green-2 font-medium"
                  >
                    {locale.common.global.buttons.showMore}
                  </Link>
                </li>
              )}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
