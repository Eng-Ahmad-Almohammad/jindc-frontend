"use server";

import { GovDetailsLayout } from "@/components";
import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { BackendEndpoints } from "@workspace/constants";
import { Governorate, LayoutCustomProps } from "@workspace/types";
import React from "react";

export default async function Layout({
  children,
  params,
}: LayoutCustomProps<{ govId: string }>) {
  const { govId, lang } = await params;

  const governorate = await apiGet<Governorate>({
    baseUrl: BASE_BACKEND_API,
    endpoint: BackendEndpoints.GET_GOVERNORATE_BY_ID,
    lang,
    endpointReplacements: {
      GOV_ID: govId,
    },
  });

  return (
    <GovDetailsLayout governorate={governorate?.data ?? null}>
      {children}
    </GovDetailsLayout>
  );
}
