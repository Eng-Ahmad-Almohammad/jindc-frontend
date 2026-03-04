"use client";

import { useRegister } from "@/hooks";
import { SignUpSchema, signUpSchema } from "@/schemas";
import { AuthPurpose } from "@/types";
import { addToast } from "@heroui/react";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { PreservedKeys, WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import {
  CustomCheckbox,
  CustomDatePicker,
  CustomInput,
  PasswordInput,
} from "@workspace/ui";
import React from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useForm } from "react-hook-form";

export function RegisterPage() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { mutateAsync: register, isPending } = useRegister();

  const authLocale = locale.web.auth;

  const { control, handleSubmit, setValue, watch } = useForm({
    mode: "all",
    resolver: zodResolver(
      signUpSchema({
        locale,
      }),
    ),
  });

  const captchaToken = watch("captcha_token");

  const handleVerificationSuccess = async (token: string | null) => {
    if (!token) {
      addToast({
        title: authLocale.toasts.captchaError,
        color: "danger",
      });
      return;
    }

    setValue("captcha_token", token);
  };

  const onSubmit = async (data: SignUpSchema) => {
    if (!captchaToken) {
      addToast({
        title: authLocale.toasts.captchaError,
        color: "danger",
      });
      return;
    }

    const response = await register({ data });

    addToast({
      title: response?.message || authLocale.toasts.registerError,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setTimeout(() => {
        push({
          href: WebRoutes.OTP_PAGE,
          options: {
            params: {
              email: data.email,
              [PreservedKeys.AUTH_PURPOSE]: AuthPurpose.REGISTER,
            },
            preserveParams: true,
          },
        });
      }, 500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <h1 className="text-3xl font-bold">{authLocale.signUpPage.title}</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md flex flex-col gap-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <CustomInput
            control={control}
            name="first_name"
            label={authLocale.signUpPage.firstName}
            placeholder={authLocale.signUpPage.firstName}
            isRequired
          />
          <CustomInput
            control={control}
            name="last_name"
            label={authLocale.signUpPage.lastName}
            placeholder={authLocale.signUpPage.lastName}
            isRequired
          />
        </div>

        <CustomInput
          control={control}
          name="email"
          type="email"
          label={authLocale.signUpPage.email}
          placeholder={authLocale.signUpPage.email}
          isRequired
          dir="ltr"
        />

        <CustomDatePicker
          control={control}
          name="birthdate"
          label={authLocale.signUpPage.birthday}
          isRequired
        />

        <CustomInput
          control={control}
          name="phone_number"
          label={authLocale.signUpPage.phoneNumber}
          placeholder={authLocale.signUpPage.phoneNumber}
          isRequired
          dir="ltr"
        />

        <PasswordInput
          control={control}
          name="password"
          label={authLocale.signUpPage.password}
          placeholder={authLocale.signUpPage.password}
          isRequired
        />

        <PasswordInput
          control={control}
          name="password_confirmation"
          label={authLocale.signUpPage.passwordConfirmation}
          placeholder={authLocale.signUpPage.passwordConfirmation}
          isRequired
        />

        <CustomCheckbox control={control} name="accept_policy">
          {authLocale.signUpPage.acceptTerms}
        </CustomCheckbox>

        <ReCAPTCHA
          sitekey={process.env.NEXT_PUBLIC_GOOGLE_CAPTCHA_SITEKEY || ""}
          onChange={handleVerificationSuccess}
        />

        <div className="flex flex-col gap-2">
          <Button type="submit" color="primary" size="lg" isLoading={isPending}>
            {authLocale.signUpPage.register}
          </Button>

          <Button
            variant="light"
            onPress={() => push({ href: WebRoutes.LOGIN_PAGE })}
          >
            {authLocale.signUpPage.alreadyHaveAccount}
          </Button>
        </div>
      </form>
    </div>
  );
}
