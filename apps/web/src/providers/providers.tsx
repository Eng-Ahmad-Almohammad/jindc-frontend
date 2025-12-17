"use client";

import { HeroUIProvider } from "@heroui/react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import React, { Fragment } from "react";

type ProvidersProps = {
  children?: React.ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return (
    <Fragment>
      <HeroUIProvider>
        <NextThemesProvider attribute="class" defaultTheme="light">
          {children}
        </NextThemesProvider>
      </HeroUIProvider>
    </Fragment>
  );
}
