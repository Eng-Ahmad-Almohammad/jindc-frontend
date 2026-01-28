"use client";

import { RightToAccessInformationForm } from "@/components";
import { useGetRightToAccessInformation } from "@/hooks";
import { Accordion, AccordionItem, Spinner } from "@heroui/react";
import { addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function FooterLinks() {
  const { locale } = useI18n();
  const queryClient = useQueryClient();

  const { rightToAccessInformation } = locale.user.footer;
  const { buttons } = locale.common.global;

  const { data, isPending } = useGetRightToAccessInformation();

  const links = data?.data || [];

  if (isPending) {
    return (
      <div className="flex justify-center my-10">
        <Spinner color="primary" size="lg" />
      </div>
    );
  }

  if (!links?.length) {
    return null;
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
        <div className="flex flex-col">
          {links.map((link) => (
            <RightToAccessInformationForm
              key={link.id}
              id={link.id}
              url={link.url}
              saveLabel={buttons?.save || ""}
              onSuccess={async (message) => {
                addToast({
                  title: message,
                  color: "success",
                });

                setTimeout(() => {
                  queryClient.invalidateQueries({
                    queryKey: ["GetRightToAccessInformation"],
                  });
                }, 500);
              }}
            />
          ))}
        </div>
      </AccordionItem>
    </Accordion>
  );
}
