"use client";

import { RightToAccessInformationForm } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { Accordion, AccordionItem, Spinner } from "@heroui/react";
import { useGetRightToAccessInformation } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function FooterLinks() {
  const { locale } = useI18n();

  const { rightToAccessInformation } = locale.user.footer;
  const { buttons } = locale.common.global;

  const { data, isPending } = useGetRightToAccessInformation({
    BASE_BACKEND_API: BASE_BACKEND_API,
  });

  const url = data?.data?.[0]?.url || "";

  if (isPending) {
    return (
      <div className="flex justify-center my-10">
        <Spinner color="primary" size="lg" />
      </div>
    );
  }

  return (
    <Accordion variant="bordered">
      <AccordionItem
        key="right-to-access-information"
        title={
          <p className="font-semibold text-gray-500">
            {rightToAccessInformation}
          </p>
        }
        classNames={{
          content: "flex flex-col gap-3",
        }}
      >
        <RightToAccessInformationForm
          saveLabel={buttons?.save || ""}
          url={url}
        />
      </AccordionItem>
    </Accordion>
  );
}
