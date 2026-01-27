"use client";

import { FaqInput, FooterMultilingualTextForm } from "@/components";
import { useGetInstructions } from "@/hooks";
import { Spinner } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function FooterToolsPage() {
  const { locale } = useI18n();

  const { data: instructions, isPending } = useGetInstructions({
    entry: "admin",
  });

  const { transferToResearcher, statisticalDataRequest } = locale.user.footer;

  if (isPending)
    return <Spinner color="primary" size="lg" className="mx-auto my-20" />;

  return (
    <section className="flex flex-col gap-7 px-5">
      {instructions?.data?.map((instruction) => (
        <FooterMultilingualTextForm
          key={instruction.id}
          instruction={instruction}
          label={
            instruction.service
              ? {
                  transfer_to_researcher: transferToResearcher,
                  statistical_data_request: statisticalDataRequest,
                }[instruction.service]
              : ""
          }
        />
      ))}

      {/* <FooterMultilingualTextForm keyName="assistance" label={assistance} /> */}

      <FaqInput />
    </section>
  );
}
