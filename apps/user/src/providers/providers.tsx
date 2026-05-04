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
import { LangCookieProvider, useI18n } from "@workspace/i18n";
import { ZustandHydrateGate } from "@workspace/utils";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useRouter } from "next/navigation";
import React, {
  type ComponentType,
  Fragment,
  useEffect,
  useState,
} from "react";

import { UserProvider } from "../auth/user-provider";
import { TanStackProvider } from "./tanstack-provider";

if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  const orig = console.error;
  console.error = (...args: unknown[]) => {
    if (
      typeof args[0] === "string" &&
      args[0].includes("Encountered a script tag")
    ) {
      return;
    }
    orig.apply(console, args);
  };
}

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
  const router = useRouter();
  const { isHydrated: datasetIsHydrated } = useDatasetStore();
  const { isHydrated: kpiIsHydrated } = useKPIsStore();
  const { isHydrated: trendingKpiIsHydrated } = useTrendingKPIsStore();
  const { isHydrated: authIsHydrated } = useAuthStore();

  const [EmperorUIProvider, setEmperorUIProvider] =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    useState<ComponentType<any> | null>(null);

  useEffect(() => {
    import("@js-empire/emperor-ui").then((mod) => {
      setEmperorUIProvider(() => mod.EmperorUIProvider);
    });
  }, []);

  const innerContent = (
    <>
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
    </>
  );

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
        <HeroUIProvider navigate={router.push}>
          <NextThemesProvider attribute="class" defaultTheme="light">
            <TanStackProvider>
              <SessionProvider>
                <AuthGuard>
                  <UserProvider>
                    {EmperorUIProvider ? (
                      <EmperorUIProvider
                        config={getEmperorUIConfig({ lang })}
                      >
                        {innerContent}
                      </EmperorUIProvider>
                    ) : (
                      innerContent
                    )}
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
