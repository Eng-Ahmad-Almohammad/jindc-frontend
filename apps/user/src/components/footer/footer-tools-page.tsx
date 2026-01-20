"use client";

import { FaqInput, FooterMultilingualTextForm } from "@/components";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function FooterToolsPage() {
  const { locale } = useI18n();

  const {
    generalInstructionsForStatisticalDataRequest,
    generalInstructionsForTransferToResearcher,
    assistance,
  } = locale.user.footer;

  return (
    <section className="flex flex-col gap-7 px-5">
      <FooterMultilingualTextForm
        keyName="generalInstructionsForStatisticalDataRequest"
        label={generalInstructionsForStatisticalDataRequest}
      />

      <FooterMultilingualTextForm
        keyName="generalInstructionsForTransferToResearcher"
        label={generalInstructionsForTransferToResearcher}
      />

      <FooterMultilingualTextForm keyName="assistance" label={assistance} />

      <FaqInput />
    </section>
  );
}
