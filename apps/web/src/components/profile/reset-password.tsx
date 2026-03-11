"use client";

import {
  useChangeCurrentCitizenPassword,
  useGetCurrentCitizenProfile,
} from "@/hooks";
import {
  ProfileResetPasswordSchema,
  profileResetPasswordSchema,
} from "@/schemas";
import { PasswordStrengthLevel, getPasswordStrength } from "@/utils";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { PasswordInput } from "@workspace/ui";
import { Lock } from "lucide-react";
import React, { useMemo } from "react";
import { useForm } from "react-hook-form";

import { ResetPasswordSkeleton } from "./reset-password-skeleton";

const PasswordStrengthStyles: Record<PasswordStrengthLevel, string> = {
  empty: "bg-default-200",
  weak: "bg-danger",
  medium: "bg-warning",
  strong: "bg-success",
} as const;

export function ProfileResetPassword() {
  const { locale } = useI18n();
  const { resetPassword } = locale.web.profile;
  const { buttons } = locale.common.global;
  const authLocale = locale.web.auth;

  const { isLoading: isProfileLoading } = useGetCurrentCitizenProfile();
  const { mutateAsync: changePassword, isPending } =
    useChangeCurrentCitizenPassword();
  const { control, handleSubmit, watch, reset, setError } =
    useForm<ProfileResetPasswordSchema>({
      mode: "all",
      resolver: zodResolver(profileResetPasswordSchema({ locale })),
      defaultValues: {
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      },
    });
  const newPasswordValue = watch("newPassword");

  const passwordStrength = useMemo(() => {
    return getPasswordStrength({ password: newPasswordValue || "" });
  }, [newPasswordValue]);

  const passwordStrengthLabel = useMemo(() => {
    return passwordStrength.level === "weak"
      ? authLocale.signUpPage.passwordStrengthLevels.weak
      : passwordStrength.level === "medium"
        ? authLocale.signUpPage.passwordStrengthLevels.medium
        : passwordStrength.level === "strong"
          ? authLocale.signUpPage.passwordStrengthLevels.strong
          : authLocale.signUpPage.passwordStrengthLevels.empty;
  }, [authLocale.signUpPage.passwordStrengthLevels, passwordStrength.level]);

  const onSubmit = async (data: ProfileResetPasswordSchema) => {
    if (passwordStrength.level !== "strong") {
      setError("newPassword", {
        type: "manual",
        message: resetPassword.weakPassword,
      });
      return;
    }

    const response = await changePassword({ data });
    const error = response?.error as
      | {
          detail?: string;
          errors?: { attr?: string | null; detail?: string }[];
        }
      | undefined;

    const isOldPasswordInvalid =
      !response?.success &&
      ((error?.errors &&
        error.errors.some((item) => item.attr === "old_password")) ||
        (!!error?.detail && !error?.errors?.length));

    const toastTitle = response?.success
      ? response?.message
      : isOldPasswordInvalid
        ? error?.detail || error?.errors?.[0]?.detail || response?.message
        : error?.detail || error?.errors?.[0]?.detail || response?.message;

    if (toastTitle) {
      addToast({
        title: toastTitle,
        color: response.success ? "success" : "danger",
      });
    }

    if (response?.success) {
      reset({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    }
  };

  if (isProfileLoading) {
    return <ResetPasswordSkeleton />;
  }

  return (
    <div className="flex flex-col gap-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full flex-col gap-6 rounded-large bg-white p-6 shadow-sm"
      >
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <Lock size={20} />
          <span>{resetPassword.title}</span>
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <PasswordInput<ProfileResetPasswordSchema>
            control={control}
            name="currentPassword"
            label={resetPassword.currentPassword}
            isRequired
            className="md:col-span-2"
            classNames={{ inputWrapper: "bg-white" }}
          />

          <PasswordInput<ProfileResetPasswordSchema>
            control={control}
            name="newPassword"
            label={resetPassword.newPassword}
            isRequired
            classNames={{ inputWrapper: "bg-white" }}
            description={resetPassword.helperText}
          />

          <PasswordInput<ProfileResetPasswordSchema>
            control={control}
            name="confirmPassword"
            label={resetPassword.confirmPassword}
            isRequired
            classNames={{ inputWrapper: "bg-white" }}
          />
        </div>

        <div className="flex flex-col gap-2 md:w-1/2">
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
        </div>

        <div className="mt-2 flex justify-end gap-3">
          <Button
            type="button"
            variant="flat"
            onPress={() =>
              reset({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
              })
            }
            isDisabled={isPending}
          >
            {buttons.reset}
          </Button>
          <Button
            type="submit"
            color="primary"
            isLoading={isPending}
            isDisabled={isPending}
          >
            {buttons.save}
          </Button>
        </div>
      </form>
    </div>
  );
}
