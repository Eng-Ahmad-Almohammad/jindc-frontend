"use client";

import { useIntegratedLogin, useLogin } from "@/hooks";
import { SignInSchema, signInSchema } from "@/schemas";
import { AuthPurpose } from "@/types";
import { Divider, addToast } from "@heroui/react";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { PreservedKeys, WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { CustomInput, PasswordInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

export function LoginPage() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { handleLoginWithSanad } = useIntegratedLogin();
  const { mutateAsync: signInWithEmail, isPending } = useLogin();

  const authLocale = locale.web.auth;

  const { control, getValues, watch } = useForm<SignInSchema>({
    mode: "all",
    resolver: zodResolver(signInSchema({ locale })),
  });

  const email = watch("email");
  const password = watch("password");
  const isFormEmpty = !email?.trim() || !password;

  const onSubmit = async () => {
    const data = getValues();
    const response = await signInWithEmail({ data });

    addToast({
      title: response?.data?.message || authLocale.toasts.signInError,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success && response?.data?.requires_otp) {
      push({
        href: WebRoutes.OTP_PAGE,
        options: {
          params: {
            email: data.email,
            [PreservedKeys.AUTH_PURPOSE]: AuthPurpose.LOGIN,
          },
          preserveParams: true,
        },
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-10">
      <h1 className="text-3xl font-bold">{authLocale.signInPage.title}</h1>

      <div className="flex flex-col gap-6 w-full max-w-md">
        <form className="flex flex-col gap-4">
          <CustomInput
            control={control}
            name="email"
            type="email"
            label={authLocale.signInPage.email}
            placeholder={authLocale.signInPage.email}
            isRequired
          />

          <PasswordInput
            control={control}
            name="password"
            label={authLocale.signInPage.password}
            placeholder={authLocale.signInPage.password}
            isRequired
          />

          <Button
            type="button"
            onPress={onSubmit}
            color="primary"
            size="lg"
            variant="bordered"
            isLoading={isPending}
            isDisabled={isPending || isFormEmpty}
          >
            {authLocale.signInPage.signIn}
          </Button>

          <Button
            variant="light"
            size="sm"
            className="self-end -mt-2"
            onPress={() => push({ href: WebRoutes.FORGOT_PASS_PAGE })}
          >
            {authLocale.signInPage.forgotPassword}
          </Button>
        </form>

        <p className="text-center text-sm opacity-80">
          {authLocale.signInPage.or}
        </p>

        <Button
          color="primary"
          size="lg"
          className="font-bold"
          onPress={handleLoginWithSanad}
        >
          {authLocale.loginWithSanad}
        </Button>

        <Divider />

        <Button
          variant="light"
          onPress={() => push({ href: WebRoutes.REGISTER_PAGE })}
        >
          {authLocale.signInPage.noAccount}
        </Button>
      </div>
    </div>
  );
}
