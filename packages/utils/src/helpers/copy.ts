"use client";

import { addToast } from "@heroui/react";

export function copyToClipboard(text: string, toastMessage: string): void {
  navigator.clipboard.writeText(text);

  addToast({
    title: toastMessage,
    color: "success",
  });
}
