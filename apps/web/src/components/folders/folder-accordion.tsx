"use client";
import { FolderTable } from "@/components";
import { Accordion, AccordionItem } from "@heroui/react";
import { WebTitle } from "@workspace/ui";
import { localize, useI18n } from "@workspace/i18n";
import { Folder } from "@workspace/types";
import React from "react";

export function FolderAccordion({ data }: { data: Folder[] }) {
  const { lang, locale } = useI18n();
  const { datasets } = locale.web.section;
  const { empty } = locale.common.global;

  if (!data || data.length === 0) {
    return (
      <section className="pb-5">
        <WebTitle title={datasets} />
        <p className="mx-auto my-5 text-gray-500 w-full text-center">{empty.folders}</p>
      </section>
    );
  }

  return (
    <section className="pb-5">
      <WebTitle title={datasets} />
      
      <Accordion variant="splitted">
        {data.map((item) => (
          <AccordionItem
            key={item.id}
            aria-label="Accordion 1"
            title={localize({ lang: lang, object: item, key: "name" })}
          >
            <FolderTable data={item.datasets} folderId={item.id} />
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
