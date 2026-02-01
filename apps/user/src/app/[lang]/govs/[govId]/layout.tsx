"use server";

import { GovHero, GovTabsNavigator } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { Divider } from "@heroui/react";
import { apiGet } from "@workspace/api";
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
    <main className="container mx-auto flex flex-col gap-4 p-10">
      <GovHero governorate={governorate?.data} />

      <Divider />
      <GovTabsNavigator />

      {children}
    </main>
  );
}
