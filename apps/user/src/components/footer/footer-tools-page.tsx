"use client";

import { FaqInput, FooterMultilingualTextForm } from "@/components";
import { useGetInstructions, useUpdateInstructions } from "@/hooks";
import { Spinner } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Instruction } from "@workspace/types";
import React from "react";

export function FooterToolsPage() {
  const { locale } = useI18n();

  const { data: instructions, isPending } = useGetInstructions({
    entry: "admin",
  });
  const { mutateAsync: updateInstruction, isPending: isUpdating } =
    useUpdateInstructions();

  const { transferToResearcher, statisticalDataRequest } = locale.user.footer;

  if (isPending)
    return <Spinner color="primary" size="lg" className="mx-auto my-20" />;

  return (
    <section className="flex flex-col gap-7 px-5">
      {instructions?.data?.map((instruction) => (
        <FooterMultilingualTextForm<Instruction>
          key={instruction.id}
          instruction={instruction}
          updateFn={async ({ id, data }) =>
            await updateInstruction({
              id,
              data: data as Instruction,
            })
          }
          isUpdating={isUpdating}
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
