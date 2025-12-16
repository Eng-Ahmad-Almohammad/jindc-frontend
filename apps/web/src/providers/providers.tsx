"use client";

import { HeroUIProvider } from "@heroui/react";
import React, { Fragment } from "react";

type ProvidersProps = {
  children?: React.ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return (
    <Fragment>
      <HeroUIProvider>{children}</HeroUIProvider>
    </Fragment>
  );
}
