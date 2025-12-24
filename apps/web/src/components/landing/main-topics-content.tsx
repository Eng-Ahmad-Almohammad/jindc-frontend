"use client";

import { useGetTopicsTree } from "@/hooks";
import { localize, useI18n } from "@workspace/i18n";
import React from "react";

export function MainTopicsContent() {
  const { data } = useGetTopicsTree();
  const { lang } = useI18n();

  return (
    <section className="grid grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-9">
      {(data || []).map(({ id, children_hierarchy, ...topic }) => (
        <div key={id} className="flex flex-col gap-3 text-lg">
          <h3 className="font-bold">
            {localize({
              object: topic,
              lang,
              key: "name",
            })}
          </h3>

          <ul className="flex flex-col gap-2">
            {(children_hierarchy || [])?.map(({ id, ...section }) => (
              <li key={id}>
                <a href="#" className="opacity-80">
                  {localize({
                    object: section,
                    lang,
                    key: "name",
                  })}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
