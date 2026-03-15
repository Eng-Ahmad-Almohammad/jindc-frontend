import { OrganizationHero } from "@/components";
import { LayoutCustomProps } from "@workspace/types";
import React from "react";

export default async function Layout({ children }: LayoutCustomProps) {
  return (
    <main className="container mx-auto flex flex-col p-10">
      <OrganizationHero />
      {children}
    </main>
  );
}
