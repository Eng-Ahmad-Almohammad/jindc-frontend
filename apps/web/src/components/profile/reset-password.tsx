"use client";

import { useChangeCurrentCitizenPassword } from "@/hooks";
import {
  ProfileResetPasswordSchema,
  profileResetPasswordSchema,
} from "@/schemas";
import { Button, Progress, addToast } from "@heroui/react";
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

  const { mutateAsync: changePassword, isPending } =
    useChangeCurrentCitizenPassword();

  const {
    control,
    handleSubmit,
    watch,
    reset,
    setError,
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
    const response = await changePassword({ data });

    if (response?.error?.errors?.length) {
      response.error.errors.forEach((error) => {
        if (!error.attr) return;

        if (error.attr === "old_password") {
          setError("currentPassword", {
            type: "server",
            message: error.detail,
          });
        }

        if (error.attr === "new_password") {
          setError("newPassword", {
            type: "server",
            message: error.detail,
          });
        }
      });
    }

    if (response?.message) {
      addToast({
        title: response.message,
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
          classNames={{ inputWrapper: "bg-white" }}
        />

        <CustomInput<ProfileResetPasswordSchema>
          control={control}
          name="newPassword"
          label={resetPassword.newPassword}
          type="password"
          description={resetPassword.helperText}
          classNames={{ inputWrapper: "bg-white" }}
        />

        <CustomInput<ProfileResetPasswordSchema>
          control={control}
          name="confirmPassword"
          label={resetPassword.confirmPassword}
          type="password"
          classNames={{ inputWrapper: "bg-white" }}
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
  );
}
