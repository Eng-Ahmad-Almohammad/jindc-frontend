"use client";

import { useGetTreeRange } from "@/hooks";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import React from "react";

export function MainTopicsContent() {
  const { data } = useGetTreeRange({ from: 1, to: 2 });
  const { lang, locale } = useI18n();
  const { push } = useCustomRouter();

  const topics = (Array.isArray(data?.data) ? data?.data : []) as Topic[];

  return (
    <section className="grid grid-cols-4 lg:grid-cols-5 gap-x-3 gap-y-9">
      {topics?.map(({ id, sections, children_hierarchy, ...topic }) => {
        // Use sections from API response, fallback to children_hierarchy for backward compatibility
        const sectionsList = sections || children_hierarchy || [];
        const topicId = id;
        const displayedSections = sectionsList.slice(0, 4);
        const hasMoreSections = sectionsList.length > 4;

        return (
          <div key={id} className="flex flex-col gap-3 text-lg">
            <button
              type="button"
              className="text-start cursor-pointer font-bold transition-colors rounded px-2 py-1 -mx-2 -my-1 hover:underline"
              onClick={() =>
                push({
                  href: WebRoutes.TOPIC_PAGE.replace("TOPIC_ID", topicId || ""),
                  options: {
                    preserveParams: false,
                  },
                })
              }
            >
              {localize({
                object: topic,
                lang,
                key: "name",
              })}
            </button>

            <ul className="flex flex-col gap-2">
              {displayedSections?.map(({ id: sectionId, ...section }) => (
                <li key={sectionId}>
                  <button
                    type="button"
                    className="text-start cursor-pointer opacity-80 hover:underline transition-colors rounded px-2 py-1 -mx-2 -my-1 inline-block"
                    onClick={() =>
                      push({
                        href: WebRoutes.SECTION_PAGE.replace(
                          "TOPIC_ID",
                          topicId || "",
                        ).replace("SECTION_ID", sectionId || ""),
                        options: {
                          preserveParams: false,
                        },
                      })
                    }
                  >
                    {localize({
                      object: section,
                      lang,
                      key: "name",
                    })}
                  </button>
                </li>
              ))}

              {hasMoreSections && (
                <li>
                  <button
                    type="button"
                    className="opacity-80 hover:underline transition-colors rounded px-2 py-1 -mx-2 -my-1 inline-block text-green-2 font-medium"
                    onClick={() =>
                      push({
                        href: WebRoutes.TOPIC_PAGE.replace(
                          "TOPIC_ID",
                          topicId || "",
                        ),
                        options: {
                          preserveParams: false,
                        },
                      })
                    }
                  >
                    {locale.common.global.buttons.showMore}
                  </button>
                </li>
              )}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
