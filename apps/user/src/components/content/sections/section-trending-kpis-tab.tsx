"use client";

import { useI18n } from "@workspace/i18n";
import React from "react";

export function SectionTrendingKpisTab() {
  const { locale } = useI18n();
  const { trendingKpisEmpty } = locale.user.topics;

  return (
    <div className="flex flex-col gap-4 p-5">
      <p className="text-center text-default-500">{trendingKpisEmpty}</p>
    </div>
  );
}

