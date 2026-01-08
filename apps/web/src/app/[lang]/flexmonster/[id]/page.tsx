import { FlexLanding } from "@/components/flexmonster";
import { PageCustomProps } from "@workspace/types";
import React from "react";

export default async function FlexmonsterPage({
  params,
}: PageCustomProps<{ id: string }>) {
  return (
    <section className="w-full flex flex-col gap-4 items-center">
      <FlexLanding params={params} />
    </section>
  );
}
