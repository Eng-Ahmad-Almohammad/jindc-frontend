import { KingdomHero, KingdomTabsNavigator } from "@/components";
import { LayoutCustomProps } from "@workspace/types";
import React from "react";

export default async function Layout({ children }: LayoutCustomProps) {
  return (
    <main className="container mx-auto flex flex-col gap-4 p-10">
      <KingdomHero />
      <KingdomTabsNavigator />

      {children}
    </main>
  );
}
