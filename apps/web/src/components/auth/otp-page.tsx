"use client";

import { useResendOtp, useVerifyOtp } from "@/hooks";
import { OTP_LENGTH_CONST, OtpSchema, otpSchema } from "@/schemas";
import { AuthPurpose } from "@/types";
import { Button, Divider, addToast } from "@heroui/react";
import { InputOtp } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { PreservedKeys, WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export function OtpPage() {
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const searchParams = useSearchParams();
  const [missingQueries, setMissingQueries] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  const email = searchParams.get("email") ?? "";
  const purpose = searchParams.get(PreservedKeys.AUTH_PURPOSE) ?? "";

  const { formState, handleSubmit, setValue, watch } = useForm<OtpSchema>({
    mode: "all",
    resolver: zodResolver(otpSchema({ locale })),
    defaultValues: { code: "" },
  });

  const { mutateAsync: verifyOtp, isPending } = useVerifyOtp({
    purpose: purpose as AuthPurpose,
  });

  const { mutateAsync: resendOtp, isPending: isResendPending } = useResendOtp({
    purpose: purpose as AuthPurpose,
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
    if ((!email || !purpose) && typeof window !== "undefined") {
      setMissingQueries(true);
    }
  }, [email, purpose]);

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
      if (purpose === AuthPurpose.LOGIN) {
        const accessToken = (response?.data as { access_token?: string })
          ?.access_token;
        const refreshToken = (response?.data as { refresh_token?: string })
          ?.refresh_token;

        if (accessToken && refreshToken) {
          await signIn("credentials", {
            callbackUrl: `/${lang}${WebRoutes.HOME_PAGE}`,
            redirect: true,
            accessToken,
            refreshToken,
          });
        } else {
          setTimeout(() => {
            push({ href: WebRoutes.HOME_PAGE });
          }, 500);
        }
      } else if (purpose === AuthPurpose.PASSWORD_RESET) {
        const token =
          (response?.data as { token?: string })?.token ??
          (response?.data as { reset_token?: string })?.reset_token;

        if (token) {
          setTimeout(() => {
            push({
              href: WebRoutes.RESET_PASS_PAGE,
              options: {
                params: { [PreservedKeys.RESET_TOKEN]: token },
                preserveParams: true,
              },
            });
          }, 500);
        } else {
          setTimeout(() => {
            push({ href: WebRoutes.LOGIN_PAGE });
          }, 500);
        }
      } else {
        setTimeout(() => {
          push({ href: WebRoutes.HOME_PAGE });
        }, 500);
      }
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
