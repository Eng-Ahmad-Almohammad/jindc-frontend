"use client";

import { Button } from "@heroui/react";
import { useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function LangSwitcher() {
  const { locale, toggleLang } = useI18n();
  const { isSmallDevice } = useWindowSize();

  return (
    <Button
      variant="light"
      isIconOnly={isSmallDevice}
      size="sm"
      className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200 rounded-lg"
      onPress={toggleLang}
    >
      {isSmallDevice
        ? locale?.common?.global?.oppositeLang.short
        : locale?.common?.global?.oppositeLang.long}
    </Button>
  );
}
