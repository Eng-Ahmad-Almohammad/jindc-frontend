import { LayoutCustomProps } from "@workspace/types";
import React from "react";

export default async function RootLayout({
  children,
}: Readonly<
  LayoutCustomProps & {
    children: React.ReactNode;
  }
>) {
  return (
    <main className="w-full flex min-h-screen flex-col items-center">
      <section className="w-full flex flex-col  ">{children}</section>
    </main>
  );
}
