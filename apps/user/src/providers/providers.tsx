"use client";

import { getEmperorUIConfig } from "@/configs";
import { AuthGuard } from "@/providers";
import { useDatasetStore, useKPIsStore } from "@/stores";
import { HeroUIProvider, ToastProvider } from "@heroui/react";
import { EmperorUIProvider } from "@js-empire/emperor-ui";
import { TanStackProvider } from "@workspace/api";
import { useI18n } from "@workspace/i18n";
import { ZustandHydrateGate } from "@workspace/utils";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import React, { Fragment } from "react";

type ProvidersProps = {
  children?: React.ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  const { lang } = useI18n();
  const { isHydrated: datasetIsHydrated } = useDatasetStore();
  const { isHydrated: kpiIsHydrated } = useKPIsStore();

  return (
    <Fragment>
      <ZustandHydrateGate isHydrated={datasetIsHydrated && kpiIsHydrated}>
        <HeroUIProvider>
          <NextThemesProvider attribute="class" defaultTheme="light">
            <TanStackProvider>
              <SessionProvider>
                <AuthGuard>
                  <EmperorUIProvider config={getEmperorUIConfig({ lang })}>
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
                          content:
                            "whitespace-normal overflow-visible text-ellipsis",
                        },
                      }}
                    />
                  </EmperorUIProvider>
                </AuthGuard>
              </SessionProvider>
            </TanStackProvider>
          </NextThemesProvider>
        </HeroUIProvider>
      </ZustandHydrateGate>
    </Fragment>
  );
}
