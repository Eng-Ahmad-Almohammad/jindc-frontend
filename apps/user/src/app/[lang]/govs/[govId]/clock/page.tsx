import { GovernorateClockForm } from "@/components/govs";
import { BASE_BACKEND_API } from "@/constants";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { Governorate, PageCustomProps } from "@workspace/types";
import React from "react";

export default async function Page({
  params,
}: PageCustomProps<{ govId: string }>) {
  const { govId, lang } = await params;

  const governorate = await apiGet<Governorate>({
    baseUrl: BASE_BACKEND_API,
    endpoint: BackendEndpoints.GET_GOVERNORATE_BY_ID,
    lang,
    endpointReplacements: {
      GOV_ID: govId,
    },
  });

  return <GovernorateClockForm govId={govId} governorate={governorate?.data} />;
}
