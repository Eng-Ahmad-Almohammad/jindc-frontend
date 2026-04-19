import { setLangCookieAction } from "@/actions";
import { Footer, Header } from "@/components";
import { Providers } from "@/providers";
import { LayoutDomId, PortalId } from "@workspace/constants";
import { LayoutCustomProps } from "@workspace/types";
import { cn } from "@workspace/ui";
import { Metadata } from "next";
import { Cairo } from "next/font/google";
import Head from "next/head";
import React from "react";

import "../../../../../styles/globals.css";
import "../../styles/web-globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "مركز البيانات الوطني",
  description: "مركز البيانات الوطني",
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function RootLayout({
  children,
  params,
}: Readonly<LayoutCustomProps>) {
  const { lang } = await params;

  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={cairo.className}
      suppressHydrationWarning
    >
      <Head>
        <link rel="icon" href="../favicon.ico" sizes="any" />
      </Head>

      <body
        className={cn(
          `w-full min-h-screen max-w-screen overflow-x-hidden flex h-fit flex-col antialiased`,
          "bg-gray-4 text-black-1 dark:bg-black-1 dark:text-gray-6",
        )}
      >
        <Providers setLangCookieAction={setLangCookieAction}>
          <div id={PortalId.LANDING_TABS_OVERLAY} />
          <div id={PortalId.SEARCH_SUGGESTIONS_BOX_OVERLAY} />

          <Header />
          <div id={LayoutDomId.FONT_SCALABLE_ROOT} className="w-full min-w-0">
            {children}
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
