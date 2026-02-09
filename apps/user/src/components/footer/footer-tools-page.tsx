"use client";

import { isAuthorized } from "@/auth";
import { FaqSection, FooterInstructionForm, FooterLinks } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { useAuthStore } from "@/stores";
import { Spinner } from "@heroui/react";
import { useGetInstructions } from "@workspace/hooks";
import React, { useMemo } from "react";

export function FooterToolsPage() {
  const { permissionsMatrix } = useAuthStore();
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

  const { canEditServiceInstructions, canEditRightToInformation, canEditFaq } =
    useMemo(
      () => ({
        canEditServiceInstructions: isAuthorized({
          permissions: ["cms.serviceinstruction.write_serviceinstruction"],
          permissionsMatrix,
        }),
        canEditRightToInformation: isAuthorized({
          permissions: [
            "cms.righttoaccessinformation.write_righttoaccessinformation",
          ],
          permissionsMatrix,
        }),
        canEditFaq: isAuthorized({
          permissions: ["cms.faq.write_faq"],
          permissionsMatrix,
        }),
      }),
      [permissionsMatrix],
    );

  if (isPending)
    return <Spinner color="primary" size="lg" className="mx-auto my-20" />;

  return (
    <section className="flex flex-col gap-7 px-5">
      {canEditServiceInstructions && (
        <>
          <FooterInstructionForm instruction={transferToResearcherInst} />
          <FooterInstructionForm instruction={statisticalDataRequestInst} />
        </>
      )}

      {canEditFaq && <FaqSection />}

      {canEditRightToInformation && <FooterLinks />}
    </section>
  );
}
