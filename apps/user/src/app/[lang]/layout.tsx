import { setLangCookieAction } from "@/actions";
import { Header } from "@/components";
import { Providers } from "@/providers";
import { LayoutCustomProps } from "@workspace/types";
import { cn } from "@workspace/ui";
import { Metadata } from "next";
import React from "react";

import "../../../../../styles/globals.css";

const CAIRO_FONT_URL =
  "https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&display=swap";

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
      className="font-cairo"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={CAIRO_FONT_URL} />
      </head>
      <body
        className={cn(
          `w-full min-h-screen max-w-screen overflow-x-hidden flex h-fit flex-col antialiased`,
          "bg-gray-4 text-black-1 dark:bg-black-1/30 dark:text-gray-6",
        )}
      >
        <Providers setLangCookieAction={setLangCookieAction}>
          <Header />
          <main className="container mx-auto">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
