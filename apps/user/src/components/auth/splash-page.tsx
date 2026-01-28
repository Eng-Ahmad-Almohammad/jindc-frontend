"use client";

import { useSplash } from "@/hooks";
import { Spinner } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function SplashPage() {
  const { locale } = useI18n();

  useSplash();

  return (
    <div className="flex flex-col gap-4 items-center justify-center min-h-screen">
      <Spinner color="primary" size="lg" />

      <p>{locale.user.auth.splash.description}</p>
    </div>
  );
}
