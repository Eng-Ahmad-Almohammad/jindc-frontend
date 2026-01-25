"use client";

import { setCookieAction } from "@/actions";
import { BASE_BACKEND_API } from "@/constants";
import { Button } from "@heroui/react";
import { BackendEndpoints, PreservedKeys } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function LoginPage() {
  const { lang, locale } = useI18n();

  const handleLogin = async () => {
    await setCookieAction(PreservedKeys.LANG, lang);
    window.location.href = `${BASE_BACKEND_API}/api/v1${BackendEndpoints.LOGIN}`;
  };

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
