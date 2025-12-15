import { LayoutCustomProps } from "@workspace/types";
import { cn } from "@workspace/ui";
import React from "react";

import "../../styles/globals.css";

export default async function RootLayout({
  children,
  params,
}: Readonly<LayoutCustomProps>) {
  const { lang } = await params;

  return (
    <html lang={lang}>
      <body
        className={cn(
          `w-full max-w-screen overflow-x-hidden flex h-fit flex-col antialiased`,
        )}
      >
        {children}
      </body>
    </html>
  );
}
