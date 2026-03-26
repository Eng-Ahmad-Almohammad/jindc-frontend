"use client";

import { addToast } from "@heroui/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { useGetCaptcha } from "@/hooks/mutations/use-get-captcha";
import { useI18n } from "@workspace/i18n";

export function useRegisterCaptcha({
  setCaptchaValue,
}: {
  setCaptchaValue: (value: string) => void;
}) {
  const { locale } = useI18n();
  const authLocale = locale.web.auth;

  const {
    mutateAsync: fetchCaptcha,
    isPending: isCaptchaPending,
  } = useGetCaptcha();

  const [captchaImageSrc, setCaptchaImageSrc] = useState<string>("");
  const [captchaKey, setCaptchaKey] = useState<string>("");
  const setCaptchaValueRef = useRef(setCaptchaValue);

  useEffect(() => {
    setCaptchaValueRef.current = setCaptchaValue;
  }, [setCaptchaValue]);

  const regenerateCaptcha = useCallback(async () => {
    const response = await fetchCaptcha();

    if (!response?.success || !response.data) {
      addToast({
        title: authLocale.toasts.captchaError,
        color: "danger",
      });
      return;
    }

    const {
      captcha_key: nextCaptchaKey,
      captcha_image: captchaImageBase64,
      image_type: imageType,
    } = response.data;

    setCaptchaKey(nextCaptchaKey);
    setCaptchaImageSrc(
      `data:${imageType || "image/png"};base64,${captchaImageBase64}`,
    );
    setCaptchaValueRef.current("");
  }, [authLocale.toasts.captchaError, fetchCaptcha]);

  useEffect(() => {
    void regenerateCaptcha();
  }, [regenerateCaptcha]);

  return {
    captchaImageSrc,
    captchaKey,
    isCaptchaPending,
    regenerateCaptcha,
  };
}

