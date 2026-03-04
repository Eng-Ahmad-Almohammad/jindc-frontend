"use client";

import { useForgotPassword } from "@/hooks";
import { ForgotPasswordSchema, forgotPasswordSchema } from "@/schemas";
import { AuthPurpose } from "@/types";
import { addToast } from "@heroui/react";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { PreservedKeys, WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { CustomInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

export function ForgotPassPage() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { mutateAsync: forgotPassword, isPending } = useForgotPassword();

  const authLocale = locale.web.auth;
  const forgotPassLocale = authLocale.forgotPassPage;

  const { control, handleSubmit } = useForm<ForgotPasswordSchema>({
    mode: "all",
    resolver: zodResolver(forgotPasswordSchema({ locale })),
  });

  const onSubmit = async (data: ForgotPasswordSchema) => {
    const response = await forgotPassword({ data });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setTimeout(() => {
        push({
          href: WebRoutes.OTP_PAGE,
          options: {
            params: {
              email: data.email,
              [PreservedKeys.AUTH_PURPOSE]: AuthPurpose.PASSWORD_RESET,
            },
            preserveParams: true,
          },
        });
      }, 500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <h1 className="text-3xl font-bold">{forgotPassLocale.title}</h1>

      <p className="text-default-500 text-center max-w-md">
        {forgotPassLocale.description}
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md flex flex-col gap-6"
      >
        <CustomInput
          control={control}
          name="email"
          type="email"
          label={forgotPassLocale.email}
          placeholder={forgotPassLocale.email}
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
            {forgotPassLocale.submit}
          </Button>

          <Button
            variant="light"
            onPress={() => push({ href: WebRoutes.LOGIN_PAGE })}
          >
            {forgotPassLocale.backToSignIn}
          </Button>
        </div>
      </form>
    </div>
  );
}
