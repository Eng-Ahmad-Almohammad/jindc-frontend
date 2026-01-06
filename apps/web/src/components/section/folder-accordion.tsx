"use client";
import { FolderTable } from "@/components";
import { Accordion, AccordionItem } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { Folder } from "@workspace/types";
import React from "react";

export function FolderAccordion({ data }: { data: Folder[] }) {
  const { lang, locale } = useI18n();
  const { datasets } = locale.web.section;
  return (
    <section className="pb-5">
      <h2 className="font-bold text-xl text-black-1 rounded-2xl dark:text-gray-6 mb-4">
        {datasets}
      </h2>
      <Accordion variant="splitted">
        {data.map((item) => (
          <AccordionItem
            key={item.id}
            aria-label="Accordion 1"
            title={localize({ lang: lang, object: item, key: "name" })}
          >
            <FolderTable data={item.datasets} />
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
