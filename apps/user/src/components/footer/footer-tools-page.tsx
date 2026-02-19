"use client";

import { FaqSection, FooterInstructionForm, FooterLinks } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { useGetInstructions } from "@/hooks";
import { Spinner } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import React, { useMemo } from "react";

export function FooterToolsPage() {
  const { locale } = useI18n();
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

  const { transferToResearcher, statisticalDataRequest } = locale.user.footer;

  return (
    <section className="flex flex-col gap-7 px-5">
      <FooterInstructionForm
        instruction={transferToResearcherInst}
        feature={transferToResearcher}
      />

      <FooterInstructionForm
        instruction={statisticalDataRequestInst}
        feature={statisticalDataRequest}
      />

      <FaqSection />

      <FooterLinks />
    </section>
  );
}
