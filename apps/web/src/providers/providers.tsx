"use client";

import { getEmperorUIConfig } from "@/configs";
import { HeroUIProvider, ToastProvider } from "@heroui/react";
import { EmperorUIProvider } from "@js-empire/emperor-ui";
import { LangCookieProvider, useI18n } from "@workspace/i18n";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import React, { Fragment } from "react";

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

import { SessionInactivityHandler } from "./session-inactivity-handler";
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

  return (
    <Fragment>
      <HeroUIProvider>
        <NextThemesProvider attribute="class" defaultTheme="light">
          <SessionProvider>
            <TanStackProvider>
              <SessionInactivityHandler />
              <EmperorUIProvider config={getEmperorUIConfig({ lang })}>
              {children}
              <ToastProvider
                placement="top-right"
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
              </EmperorUIProvider>
            </TanStackProvider>
          </SessionProvider>
        </NextThemesProvider>
      </HeroUIProvider>
    </Fragment>
  );
}
