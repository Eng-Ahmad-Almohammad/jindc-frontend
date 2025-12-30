import { addToast } from "@heroui/react";
import { Locale } from "@workspace/i18n";

export function copyToClipboard(text: string, locale: Locale): void {
  navigator.clipboard.writeText(text);

  addToast({
    title: locale.toasts.COPIED_TO_CLIPBOARD,
    color: "success",
  });
}
