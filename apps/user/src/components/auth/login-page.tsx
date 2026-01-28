"use client";

import { useLogin } from "@/hooks";
import { Button } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function LoginPage() {
  const { locale } = useI18n();
  const { handleLogin } = useLogin();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-10">
      <h1 className="text-3xl font-bold">{locale.user.auth.title}</h1>

      <Button
        color="primary"
        size="lg"
        variant="ghost"
        className="font-bold"
        onPress={handleLogin}
      >
        {locale.user.auth.loginWithKeycloak}
      </Button>
    </div>
  );
}
