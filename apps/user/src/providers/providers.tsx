"use client";

import { useDatasetStore, useKPIsStore } from "@/stores";
import { HeroUIProvider, ToastProvider } from "@heroui/react";
import { TanStackProvider } from "@workspace/api";
import { ZustandHydrateGate } from "@workspace/utils";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import React, { Fragment } from "react";

type ProvidersProps = {
  children?: React.ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  const { isHydrated: datasetIsHydrated } = useDatasetStore();
  const { isHydrated: kpiIsHydrated } = useKPIsStore();

  return (
    <Fragment>
      <ZustandHydrateGate isHydrated={datasetIsHydrated && kpiIsHydrated}>
        <HeroUIProvider>
          <NextThemesProvider attribute="class" defaultTheme="light">
            <TanStackProvider>
              {children}
              <ToastProvider
                placement="top-center"
                toastProps={{
                  radius: "lg",
                  size: "lg",
                  color: "primary",
                  variant: "flat",
                  timeout: 4000,
                  classNames: {
                    content: "whitespace-normal overflow-visible text-ellipsis",
                  },
                }}
              />
            </TanStackProvider>
          </NextThemesProvider>
        </HeroUIProvider>
      </ZustandHydrateGate>
    </Fragment>
  );
}
