"use client";

import { Spinner } from "@heroui/react";
import React from "react";

export const ZustandHydrateGate = ({
  children,
  isHydrated,
}: {
  children: React.ReactNode;
  isHydrated: boolean;
}) => {
  if (!isHydrated)
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <Spinner size="lg" color="primary" className="m-auto" />
      </div>
    );

  return <>{children}</>;
};
