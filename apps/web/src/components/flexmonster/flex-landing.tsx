import { LandingHero } from "@/components";
import { FlexmonsterViewer } from "@/components/flexmonster";
import { PageCustomProps } from "@workspace/types";
import React from "react";

import { BreadcrumbsFlexmonsterWrapper } from "./breadcrump-flexmonster-wrapper";

export async function FlexLanding({ params }: PageCustomProps<{ id: string }>) {
  const { id } = await params;
  console.log("idlanding", id);
  return (
    <section className="w-full flex flex-col gap-4 items-center">
      <LandingHero />
      <section className=" flex flex-col gap-4 items-center lg:w-[83vw] pb-10  px-13 lg:px-0 mx-auto w-full max-w-7xl">
        <BreadcrumbsFlexmonsterWrapper id={id} />
        <FlexmonsterViewer />
      </section>
    </section>
  );
}
