"use client";

import { Button } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { LogIn, Menu, Moon } from "lucide-react";
import React from "react";

export function Header() {
  const { locale } = useI18n();

  return (
    <header className="flex items-center justify-center w-full h-22 px-20 bg-white">
      <menu className="container flex items-center justify-between gap-3 size-full">
        <Button
          variant="light"
          startContent={<Menu className="size-5" />}
          size="sm"
          isIconOnly
        />

        <section className="flex items-center gap-4">
          <Button
            variant="ghost"
            color="primary"
            startContent={<LogIn className="size-4" />}
            size="sm"
          >
            <p>{locale?.web?.header?.login}</p>
          </Button>

          <Button
            variant="light"
            startContent={<Moon className="size-5" />}
            size="sm"
            isIconOnly
          />
        </section>
      </menu>
    </header>
  );
}
