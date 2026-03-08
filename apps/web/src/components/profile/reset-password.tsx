"use client";

import {
  ProfileResetPasswordSchema,
  profileResetPasswordSchema,
} from "@/schemas";
import { Button, Progress } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { CustomInput } from "@workspace/ui";
import { Lock } from "lucide-react";
import React, { useMemo } from "react";
import { useForm } from "react-hook-form";

export function ProfileResetPassword() {
  const { locale } = useI18n();
  const { resetPassword } = locale.web.profile;
  const { buttons } = locale.common.global;

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { isSubmitting },
  } = useForm<ProfileResetPasswordSchema>({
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
    // TODO: integrate with real reset-password API
    console.log("Profile reset password submit", data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full flex-col gap-6 rounded-large bg-white p-6 shadow-sm"
    >
      <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Lock size={20} />
        <span>{resetPassword.title}</span>
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        <CustomInput<ProfileResetPasswordSchema>
          control={control}
          name="currentPassword"
          label={resetPassword.currentPassword}
          type="password"
          className="md:col-span-2"
        />

        <CustomInput<ProfileResetPasswordSchema>
          control={control}
          name="newPassword"
          label={resetPassword.newPassword}
          type="password"
          description={resetPassword.helperText}
        />

        <CustomInput<ProfileResetPasswordSchema>
          control={control}
          name="confirmPassword"
          label={resetPassword.confirmPassword}
          type="password"
        />
      </div>

      <div className="flex flex-col gap-2 md:w-1/2">
        <Progress
          size="sm"
          aria-label="password-strength"
          value={(passwordStrength / 4) * 100}
          className="max-w-full"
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
          isDisabled={isSubmitting}
        >
          {buttons.reset}
        </Button>
        <Button type="submit" color="primary" isLoading={isSubmitting}>
          {buttons.save}
        </Button>
      </div>
    </form>
  );
}
