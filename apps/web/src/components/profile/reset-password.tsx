"use client";

import { useChangeCurrentCitizenPassword, useGetCurrentCitizenProfile } from "@/hooks";
import {
  ProfileResetPasswordSchema,
  profileResetPasswordSchema,
} from "@/schemas";
import { Button, Progress, Skeleton, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { PasswordInput } from "@workspace/ui";
import { Lock } from "lucide-react";
import React, { useMemo } from "react";
import { useForm } from "react-hook-form";

export function ProfileResetPassword() {
  const { locale } = useI18n();
  const { resetPassword } = locale.web.profile;
  const { buttons } = locale.common.global;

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
    if (!newPasswordValue) return 0;
    let score = 0;
    if (newPasswordValue.length >= 8) score++;
    if (/[A-Z]/.test(newPasswordValue)) score++;
    if (/[0-9]/.test(newPasswordValue)) score++;
    if (/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(newPasswordValue)) score++;
    return score;
  }, [newPasswordValue]);

  const onSubmit = async (data: ProfileResetPasswordSchema) => {
    if (passwordStrength < 4) {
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
    return (
      <div className="flex w-full flex-col gap-6 rounded-large bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-5 rounded" />
          <Skeleton className="h-6 w-44 rounded" />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-2 md:col-span-2">
            <Skeleton className="h-4 w-32 rounded" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-2">
              <Skeleton className="h-4 w-28 rounded" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 md:w-1/2">
          <Skeleton className="h-2 w-full rounded-full" />
        </div>

        <div className="mt-2 flex justify-end gap-3">
          <Skeleton className="h-10 w-20 rounded-lg" />
          <Skeleton className="h-10 w-16 rounded-lg" />
        </div>
      </div>
    );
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
          <Progress
            size="sm"
            aria-label="password-strength"
            value={(passwordStrength / 4) * 100}
            className="max-w-full"
            color="primary"
            classNames={{
              indicator: "bg-[var(--color-orange-1)]",
            }}
          />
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
