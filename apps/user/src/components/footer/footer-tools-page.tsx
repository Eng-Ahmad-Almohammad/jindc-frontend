"use client";

import { FaqInput, FooterInstructionForm } from "@/components";
import { useGetInstructions } from "@/hooks";
import { Spinner } from "@heroui/react";
import React from "react";

export function FooterToolsPage() {
  const { data: instructions, isPending } = useGetInstructions({
    entry: "admin",
  });

  if (isPending)
    return <Spinner color="primary" size="lg" className="mx-auto my-20" />;

  return (
    <section className="flex flex-col gap-7 px-5">
      {instructions?.data?.map((instruction) => (
        <FooterInstructionForm key={instruction.id} instruction={instruction} />
      ))}

      {/* <FooterMultilingualTextForm keyName="assistance" label={assistance} /> */}

      <FaqInput />
    </section>
  );
}
