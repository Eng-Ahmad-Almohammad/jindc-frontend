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
import { LangCookieProvider, useI18n } from "@workspace/i18n";
import { ZustandHydrateGate } from "@workspace/utils";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import React, { Fragment } from "react";

import { UserProvider } from "../auth/user-provider";
import { TanStackProvider } from "./tanstack-provider";

type ProvidersProps = {
  children?: React.ReactNode;
  setLangCookieAction: (arg: { lang: "ar" | "en" }) => Promise<void>;
};

export function Providers({ children, setLangCookieAction }: ProvidersProps) {
  return (
    <LangCookieProvider setLangCookieAction={setLangCookieAction}>
      <ProvidersInner>{children}</ProvidersInner>
    </LangCookieProvider>
  );
}

function ProvidersInner({ children }: { children?: React.ReactNode }) {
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
