"use client";

import { AuthGuard } from "@/auth";
import { getEmperorUIConfig } from "@/configs";
import {
  useAuthStore,
  useDatasetStore,
  useKPIsStore,
  useTrendingKPIsStore,
} from "@/stores";
import { HeroUIProvider, ToastProvider } from "@heroui/react";
import { EmperorUIProvider } from "@js-empire/emperor-ui";
import { useI18n } from "@workspace/i18n";
import { ZustandHydrateGate } from "@workspace/utils";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import React, { Fragment } from "react";

import { UserProvider } from "../auth/user-provider";
import { SessionInactivityHandler } from "./session-inactivity-handler";
import { TanStackProvider } from "./tanstack-provider";

type ProvidersProps = {
  children?: React.ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  const { lang } = useI18n();
  const { isHydrated: datasetIsHydrated } = useDatasetStore();
  const { isHydrated: kpiIsHydrated } = useKPIsStore();
  const { isHydrated: trendingKpiIsHydrated } = useTrendingKPIsStore();
  const { isHydrated: authIsHydrated } = useAuthStore();

  return (
    <Fragment>
      <ZustandHydrateGate
        isHydrated={
          datasetIsHydrated &&
          kpiIsHydrated &&
          trendingKpiIsHydrated &&
          authIsHydrated
        }
      >
        <HeroUIProvider>
          <NextThemesProvider attribute="class" defaultTheme="light">
            <TanStackProvider>
              <SessionProvider>
                <SessionInactivityHandler />
                <AuthGuard>
                  <UserProvider>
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
                  </UserProvider>
                </AuthGuard>
              </SessionProvider>
            </TanStackProvider>
          </NextThemesProvider>
        </HeroUIProvider>
      </ZustandHydrateGate>
    </Fragment>
  );
}
