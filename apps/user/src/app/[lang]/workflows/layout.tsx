import { WorkflowReadAccessGuard, WorkflowsHero } from "@/components";
import { LayoutCustomProps } from "@workspace/types";
import React from "react";

export default async function Layout({
  children,
}: Readonly<LayoutCustomProps>) {
  return (
    <main className="container mx-auto flex flex-col gap-4 p-5 pb-20">
      <WorkflowReadAccessGuard>
        <WorkflowsHero />
        {children}
      </WorkflowReadAccessGuard>
    </main>
  );
}
