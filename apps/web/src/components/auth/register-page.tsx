"use client";

import { useRegister, useRegisterCaptcha } from "@/hooks";
import { SignUpApiPayload, SignUpSchema, signUpSchema } from "@/schemas";
import { AuthPurpose } from "@/types";
import { PasswordStrengthLevel, getPasswordStrength } from "@/utils";
import { addToast } from "@heroui/react";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { PreservedKeys, WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { SelectOption } from "@workspace/types";
import {
  CustomCheckbox,
  CustomDatePicker,
  CustomDropdown,
  CustomInput,
  PasswordInput,
  getBirthdateConstraintsForMinAge,
} from "@workspace/ui";
import Image from "next/image";
import React, { useMemo } from "react";
import { useForm } from "react-hook-form";
import {
  getCountries,
  getCountryCallingCode,
} from "react-phone-number-input/input";

const PasswordStrengthStyles: Record<PasswordStrengthLevel, string> = {
  empty: "bg-default-200",
  weak: "bg-danger",
  medium: "bg-warning",
  strong: "bg-success",
} as const;

export function RegisterPage() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { mutateAsync: register, isPending } = useRegister();

  const authLocale = locale.web.auth;
  const { personalInfo } = locale.web.profile;

  const countries: SelectOption[] = useMemo(
    () =>
      getCountries()?.map((isoCode) => {
        const callingCode = getCountryCallingCode(isoCode);
        return {
          id: isoCode,
          label: `${isoCode} (+${callingCode})`,
        };
      }) ?? [],
    [],
  );

  const birthdateConstraints = useMemo(
    () => getBirthdateConstraintsForMinAge(18),
    [],
  );

  const { control, handleSubmit, setValue, watch } = useForm({
    mode: "all",
    resolver: zodResolver(
      signUpSchema({
        locale,
      }),
    ),
    defaultValues: {
      birthdate: birthdateConstraints.defaultDateStr,
      countryCode: "JO",
    },
  });

  const { captchaImageSrc, captchaKey, isCaptchaPending, regenerateCaptcha } =
    useRegisterCaptcha({
      setCaptchaValue: (value) =>
        setValue("captcha_value", value, {
          shouldValidate: false,
          shouldDirty: false,
        }),
    });
  const password = watch("password") || "";
  const passwordStrength = getPasswordStrength({ password });
  const passwordStrengthLabel =
    authLocale.signUpPage.passwordStrengthLevels[passwordStrength.level];

  const onSubmit = async (data: SignUpSchema) => {
    if (!captchaKey) {
      addToast({
        title: authLocale.toasts.captchaError,
        color: "danger",
      });
      await regenerateCaptcha();
      return;
    }

    const { countryCode, phoneNumber, ...rest } = data;
    const callingCode = getCountryCallingCode(
      countryCode as Parameters<typeof getCountryCallingCode>[0],
    );
    const apiPayload: SignUpApiPayload = {
      ...rest,
      captcha_key: captchaKey,
      phone_number: `+${callingCode}${phoneNumber}`,
    };

    try {
      const response = await register({ data: apiPayload });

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
      } else {
        await regenerateCaptcha();
      }
    } catch {
      addToast({
        title: authLocale.toasts.registerError,
        color: "danger",
      });
      await regenerateCaptcha();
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
          minValue={birthdateConstraints.minValue}
          maxValue={birthdateConstraints.maxValue}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <CustomDropdown
            control={control}
            name="countryCode"
            label={personalInfo.countryCode}
            options={countries}
          />
          <CustomInput
            control={control}
            name="phoneNumber"
            label={personalInfo.phoneNumber}
            placeholder={personalInfo.phoneNumber}
            isRequired
            dir="ltr"
          />
        </div>

        <PasswordInput
          control={control}
          name="password"
          label={authLocale.signUpPage.password}
          placeholder={authLocale.signUpPage.password}
          isRequired
        />
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs text-default-500">
            <span>{authLocale.signUpPage.passwordStrengthLabel}</span>
            <span>{passwordStrengthLabel}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-default-100 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${PasswordStrengthStyles[passwordStrength.level]}`}
              style={{ width: `${passwordStrength.progress}%` }}
            />
          </div>
        </div>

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

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-4">
            {captchaImageSrc ? (
              <Image
                src={captchaImageSrc}
                alt={authLocale.signUpPage.captchaValue}
                width={160}
                height={56}
                unoptimized
                className="w-40 h-14 object-contain rounded border border-default-200 bg-default-50"
              />
            ) : (
              <div className="w-40 h-14 rounded bg-default-100 animate-pulse" />
            )}

            <Button
              variant="light"
              size="sm"
              isDisabled={isCaptchaPending}
              onPress={() => void regenerateCaptcha()}
            >
              {authLocale.signUpPage.refreshCaptcha}
            </Button>
          </div>

          <CustomInput
            control={control}
            name="captcha_value"
            label={authLocale.signUpPage.captchaValue}
            placeholder={authLocale.signUpPage.captchaValue}
            isRequired
            dir="ltr"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Button
            type="submit"
            color="primary"
            size="lg"
            isLoading={isPending}
            isDisabled={!captchaKey || isCaptchaPending}
          >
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
