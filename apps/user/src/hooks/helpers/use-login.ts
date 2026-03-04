"use client";

import { setCookieAction } from "@/actions";
import { BASE_BACKEND_API } from "@/constants";
import { addToast } from "@heroui/react";
import { BackendEndpoints, PreservedKeys } from "@workspace/constants";
import { useRunOnce } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { useSearchParams } from "next/navigation";

export function useLogin() {
  const searchParams = useSearchParams();
  const { lang, locale } = useI18n();

  useRunOnce({
    callback: () => {
      const authParam = searchParams.get("auth");

      if (authParam === "failed") {
        addToast({ title: locale.toasts.AUTH_FAILED, color: "danger" });
      }
    },
    dependencies: [searchParams, locale],
  });

  const handleLogin = async () => {
    await setCookieAction({
      key: PreservedKeys.LANG,
      value: lang,
    });
    window.location.href = `${BASE_BACKEND_API}/api/v1${BackendEndpoints.LOGIN_KEYCLOAK}`;
  };

  return {
    handleLogin,
  };
}
