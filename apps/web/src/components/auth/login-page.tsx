"use client";

import { useIntegratedLogin, useSignIn } from "@/hooks";
import { SignInSchema, signInSchema } from "@/schemas";
import { Divider, addToast } from "@heroui/react";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { CustomInput } from "@workspace/ui";
import { signIn } from "next-auth/react";
import React from "react";
import { useForm } from "react-hook-form";

export function LoginPage() {
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const { handleLoginWithSanad } = useIntegratedLogin();
  const { mutateAsync: signInWithEmail, isPending } = useSignIn();

  const authLocale = locale.web.auth;
  const { control, handleSubmit } = useForm<SignInSchema>({
    mode: "all",
    resolver: zodResolver(signInSchema({ locale })),
  });

  const onSubmit = async (data: SignInSchema) => {
    const response = await signInWithEmail({ data });

    if (response?.success && response?.data) {
      const accessToken = (response.data as { access_token?: string })
        ?.access_token;
      const refreshToken = (response.data as { refresh_token?: string })
        ?.refresh_token;

      if (accessToken && refreshToken) {
        await signIn("credentials", {
          callbackUrl: `/${lang}${WebRoutes.HOME_PAGE}`,
          redirect: true,
          accessToken,
          refreshToken,
        });
      } else {
        addToast({
          title: authLocale.toasts.signInError,
          color: "danger",
        });
      }
    } else {
      addToast({
        title: response?.message || authLocale.toasts.signInError,
        color: "danger",
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-10">
      <h1 className="text-3xl font-bold">{authLocale.signInPage.title}</h1>

      <div className="flex flex-col gap-6 w-full max-w-md">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <CustomInput
            control={control}
            name="email"
            type="email"
            label={authLocale.signInPage.email}
            placeholder={authLocale.signInPage.email}
            isRequired
          />

          <CustomInput
            control={control}
            name="password"
            type="password"
            label={authLocale.signInPage.password}
            placeholder={authLocale.signInPage.password}
            isRequired
          />

          <Button
            type="submit"
            color="primary"
            size="lg"
            variant="bordered"
            isLoading={isPending}
            isDisabled={isPending}
          >
            {authLocale.signInPage.signIn}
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
