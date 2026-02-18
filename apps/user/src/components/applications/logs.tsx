"use client";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function Logs() {
  const { locale } = useI18n();
  const { logs } = locale.user.applications;
  return <div>{logs}</div>;
}
