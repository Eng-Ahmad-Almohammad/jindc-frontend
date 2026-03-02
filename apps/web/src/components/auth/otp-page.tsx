"use client";

import { useResendOtp, useVerifyOtp } from "@/hooks";
import { OTP_LENGTH_CONST, OtpSchema, otpSchema } from "@/schemas";
import { Button, Divider, addToast } from "@heroui/react";
import { InputOtp } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export function OtpPage() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const searchParams = useSearchParams();
  const [missingQueries, setMissingQueries] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  const email = searchParams.get("email") ?? "";
  const entry = searchParams.get("entry") ?? "";

  const { formState, handleSubmit, setValue, watch } = useForm<OtpSchema>({
    mode: "all",
    resolver: zodResolver(otpSchema({ locale })),
    defaultValues: { code: "" },
  });

  const { mutateAsync: verifyOtp, isPending } = useVerifyOtp({
    entry: entry as "register" | "login",
  });

  const { mutateAsync: resendOtp, isPending: isResendPending } = useResendOtp({
    entry: entry as "register" | "login",
  });

  const isResendDisabled = resendCountdown > 0 || isResendPending;
  const otpValue = watch("code");

  const authLocale = locale.web.auth;
  const otpLocale = authLocale.otpPage;

  useEffect(() => {
    if (resendCountdown <= 0) return;
    const timer = setInterval(() => {
      setResendCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCountdown]);

  const handleResend = useCallback(async () => {
    if (!email || resendCountdown > 0) return;

    const response = await resendOtp({ payload: { email } });

    addToast({
      title: response?.success
        ? authLocale.toasts.resendOtpSuccess
        : (response?.message ?? authLocale.toasts.resendOtpError),
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setResendCountdown(60);
    }
  }, [email, resendCountdown, resendOtp, authLocale.toasts]);

  useEffect(() => {
    if ((!email || !entry) && typeof window !== "undefined") {
      setMissingQueries(true);
    }
  }, [email, entry]);

  const onSubmit = async (data: OtpSchema) => {
    if (!email) {
      addToast({
        title: authLocale.toasts.otpError,
        color: "danger",
      });
      return;
    }

    const response = await verifyOtp({
      payload: { email, code: data.code },
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setTimeout(() => {
        push({ href: WebRoutes.HOME_PAGE });
      }, 500);
    }
  };

  if (missingQueries) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <p className="text-danger">{otpLocale.wrongEntryGoToLogin}</p>
        <Button
          variant="flat"
          onPress={() => push({ href: WebRoutes.LOGIN_PAGE })}
        >
          {otpLocale.backToSignIn}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <h1 className="text-3xl font-bold">{otpLocale.title}</h1>

      <p className="text-default-500 text-center max-w-md">
        {otpLocale.description}
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md flex flex-col gap-6 items-center"
      >
        <InputOtp
          length={OTP_LENGTH_CONST}
          value={otpValue}
          onValueChange={(value) =>
            setValue("code", value, { shouldValidate: true })
          }
          label={otpLocale.label}
          description={undefined}
          errorMessage={formState.errors.code?.message}
          isInvalid={!!formState.errors.code}
          isRequired
          variant="faded"
          size="lg"
          classNames={{
            base: "justify-center",
          }}
          dir="ltr"
        />

        <div className="w-full flex flex-col gap-4">
          <Button
            type="submit"
            color="primary"
            size="sm"
            className="w-fit mx-auto px-10"
            isLoading={isPending}
            isDisabled={!(otpValue?.length === OTP_LENGTH_CONST)}
          >
            {otpLocale.submit}
          </Button>

          <Button
            type="button"
            variant="flat"
            size="sm"
            className="w-fit mx-auto"
            onPress={handleResend}
            isDisabled={isResendDisabled}
            isLoading={isResendPending}
          >
            {resendCountdown > 0
              ? otpLocale.resendIn.replace("NUMBER", String(resendCountdown))
              : otpLocale.resend}
          </Button>

          <Divider className="w-full" />

          <Button
            variant="light"
            onPress={() => push({ href: WebRoutes.LOGIN_PAGE })}
            className="w-fit mx-auto px-10"
          >
            {otpLocale.backToSignIn}
          </Button>
        </div>
      </form>
    </div>
  );
}
