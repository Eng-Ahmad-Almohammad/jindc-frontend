import { BASE_BACKEND_API } from "@/constants";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { AvailableDashboard, LayoutCustomProps } from "@workspace/types";
import { cn } from "@workspace/ui";
import React from "react";

import "../../styles/globals.css";

export default async function RootLayout({
  children,
  params,
}: Readonly<LayoutCustomProps>) {
  const { lang } = await params;

  const res = await apiGet<AvailableDashboard[]>({
    baseUrl: BASE_BACKEND_API,
    endpoint: BackendEndpoints.SUPERSET_AVAILABLE_DASHBOARDS,
    lang,
  });

  console.log(res);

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
