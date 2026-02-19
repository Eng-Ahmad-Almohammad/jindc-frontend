"use client";

import { isAuthorized } from "@/auth";
import { RightToAccessInformationForm } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { useGetRightToAccessInformation } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Accordion, AccordionItem, Spinner } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { FeatureBlockedMessage } from "@workspace/ui";
import React, { useMemo } from "react";

const RIGHT_TO_ACCESS_INFORMATION_WRITE_PERMISSION =
  "cms.righttoaccessinformation.write_righttoaccessinformation";

export function FooterLinks() {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();

  const { rightToAccessInformation } = locale.user.footer;
  const { buttons } = locale.common.global;

  const canWriteRightToAccessInformation = useMemo(
    () =>
      isAuthorized({
        permissions: [RIGHT_TO_ACCESS_INFORMATION_WRITE_PERMISSION],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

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

  if (!canWriteRightToAccessInformation) {
    return <FeatureBlockedMessage feature={rightToAccessInformation} />;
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
