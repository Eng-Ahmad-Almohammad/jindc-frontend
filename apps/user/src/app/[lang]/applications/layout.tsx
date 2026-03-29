import { LayoutCustomProps } from "@workspace/types";
import React from "react";

export default function Layout({ children }: Readonly<LayoutCustomProps>) {
  return (
    <div className="w-full container mx-auto flex flex-col gap-4">
      {children}
    </div>
  );
}
