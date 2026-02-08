import { Header } from "@/components";
import { Providers } from "@/providers";
import { LayoutCustomProps } from "@workspace/types";
import { cn } from "@workspace/ui";
import React from "react";

import "../../../../../styles/globals.css";
import "../../styles/user-globals.css";

export default async function RootLayout({
  children,
  params,
}: Readonly<LayoutCustomProps>) {
  const { lang } = await params;

  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <body
        className={cn(
          `w-full min-h-screen max-w-screen overflow-x-hidden flex h-fit flex-col antialiased`,
          "bg-gray-4 text-black-1 dark:bg-black-1/30 dark:text-gray-6",
        )}
      >
        <Providers>
          <Header />
          <main className="container mx-auto">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
