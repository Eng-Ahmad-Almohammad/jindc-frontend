"use client";

import { setCookieAction } from "@/actions";
import { BASE_BACKEND_API } from "@/constants";
import { addToast } from "@heroui/react";
import {
  BackendEndpoints,
  PreservedKeys,
  WebRoutes,
} from "@workspace/constants";
import { useCustomRouter, useRunOnce } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { useSearchParams } from "next/navigation";

export function useIntegratedLogin() {
  const searchParams = useSearchParams();
  const { lang, locale } = useI18n();
  const { push } = useCustomRouter();

  useRunOnce({
    callback: () => {
      const authParam = searchParams.get("auth");

      if (authParam === "failed") {
        addToast({
          title: locale.web.auth.toasts.authFailed,
          color: "danger",
        });
      }
    },
    dependencies: [searchParams, locale],
  });

  const handleLoginWithSanad = async () => {
    return push({
      href: WebRoutes.UNDER_PROCESS_PAGE,
    });

    await setCookieAction({
      key: PreservedKeys.LANG,
      value: lang,
    });
    window.location.href = `${BASE_BACKEND_API}/api/v1${BackendEndpoints.LOGIN_SANAD}`;
  };

  return {
    handleLoginWithSanad,
  };
}
