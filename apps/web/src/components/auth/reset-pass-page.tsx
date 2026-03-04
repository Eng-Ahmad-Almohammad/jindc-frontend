"use client";

import { useResetPassword } from "@/hooks";
import { ResetPasswordSchema, resetPasswordSchema } from "@/schemas";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { PreservedKeys, WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { PasswordInput } from "@workspace/ui";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export function ResetPassPage() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const searchParams = useSearchParams();
  const [missingToken, setMissingToken] = useState(false);

  const token = searchParams.get(PreservedKeys.RESET_TOKEN) ?? "";

  const { mutateAsync: resetPassword, isPending } = useResetPassword();

  const authLocale = locale.web.auth;
  const resetPassLocale = authLocale.resetPassPage;

  const { control, handleSubmit } = useForm<ResetPasswordSchema>({
    mode: "all",
    resolver: zodResolver(resetPasswordSchema({ locale })),
  });

  useEffect(() => {
    if (!token && typeof window !== "undefined") {
      setMissingToken(true);
    }
  }, [token]);

  const onSubmit = async (data: ResetPasswordSchema) => {
    if (!token) {
      addToast({
        title: authLocale.toasts.resetPasswordError,
        color: "danger",
      });
      return;
    }

    const response = await resetPassword({ data, token });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setTimeout(() => {
        push({ href: WebRoutes.LOGIN_PAGE });
      }, 500);
    }
  };

  if (missingToken) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <p className="text-danger text-center">
          {authLocale.otpPage.wrongEntryGoToLogin}
        </p>
        <Button
          variant="flat"
          onPress={() => push({ href: WebRoutes.LOGIN_PAGE })}
        >
          {authLocale.otpPage.backToSignIn}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <h1 className="text-3xl font-bold">{resetPassLocale.title}</h1>

      <p className="text-default-500 text-center max-w-md">
        {resetPassLocale.description}
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md flex flex-col gap-6"
      >
        <PasswordInput
          control={control}
          name="password"
          label={resetPassLocale.password}
          placeholder={resetPassLocale.password}
          isRequired
        />

        <PasswordInput
          control={control}
          name="password_confirmation"
          label={resetPassLocale.passwordConfirmation}
          placeholder={resetPassLocale.passwordConfirmation}
          isRequired
        />

        <div className="flex flex-col gap-4">
          <Button
            type="submit"
            color="primary"
            size="lg"
            isLoading={isPending}
            isDisabled={isPending}
          >
            {resetPassLocale.submit}
          </Button>

          <Button
            variant="light"
            onPress={() => push({ href: WebRoutes.LOGIN_PAGE })}
          >
            {resetPassLocale.backToSignIn}
          </Button>
        </div>
      </form>
    </div>
  );
}
