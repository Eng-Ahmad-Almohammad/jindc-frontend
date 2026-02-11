"use client";

import { FaqSection, FooterInstructionForm, FooterLinks } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { Spinner } from "@heroui/react";
import { useGetInstructions } from "@workspace/hooks";
import React, { useMemo } from "react";

export function FooterToolsPage() {
  const { data: instructions, isPending } = useGetInstructions({
    BASE_BACKEND_API: BASE_BACKEND_API,
  });

  const { transferToResearcherInst, statisticalDataRequestInst } =
    useMemo(() => {
      return {
        transferToResearcherInst: instructions?.data?.find(
          (instruction) => instruction?.service === "transfer_to_researcher",
        ),
        statisticalDataRequestInst: instructions?.data?.find(
          (instruction) => instruction?.service === "statistical_data_request",
        ),
      };
    }, [instructions?.data]);

  if (isPending)
    return <Spinner color="primary" size="lg" className="mx-auto my-20" />;

  return (
    <section className="flex flex-col gap-7 px-5">
      <FooterInstructionForm instruction={transferToResearcherInst} />
      <FooterInstructionForm instruction={statisticalDataRequestInst} />

      <FaqSection />

      <FooterLinks />
    </section>
  );
}
