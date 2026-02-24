"use client";

import {
  GovHero,
  GovTabsNavigator,
  GovernorateProvider,
} from "@/components";
import { Governorate } from "@workspace/types";
import { Divider } from "@heroui/react";
import React from "react";

export function GovDetailsLayout({
  governorate,
  children,
}: {
  governorate?: Governorate | null;
  children: React.ReactNode;
}) {
  return (
    <GovernorateProvider governorate={governorate}>
      <main className="container mx-auto flex flex-col gap-4 p-10">
        <GovHero governorate={governorate} />

        <Divider />
        <GovTabsNavigator />

        {children}
      </main>
    </GovernorateProvider>
  );
}
