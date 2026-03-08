"use client";

import { Button } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { CustomInput } from "@workspace/ui";
import { Trash2 } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";

type DeleteAccountForm = {
  password: string;
};

export function ProfileDeleteAccount() {
  const { locale } = useI18n();
  const { deleteAccount } = locale.web.profile;
  const { buttons } = locale.common.global;

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<DeleteAccountForm>({
    defaultValues: {
      password: "",
    },
  });

  const onSubmit = async (data: DeleteAccountForm) => {
    // TODO: integrate with real delete-account API
    console.log("Profile delete account submit", data);
  };

  return (
    <div className="flex flex-col gap-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full flex-col gap-6 rounded-large bg-white p-6 shadow-sm"
      >
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <Trash2 size={20} className="text-danger" />
          <span>{deleteAccount.title}</span>
        </h2>

        <div className="rounded-large border border-danger-200 bg-danger-50 p-4 space-y-4">
          <p className="flex items-center gap-2 text-danger-700 font-semibold">
            <Trash2 size={18} />
            <span>{deleteAccount.dangerTitle}</span>
          </p>

          <p className="rounded-medium bg-danger-100 p-3 text-sm text-danger-800">
            {deleteAccount.warning}
          </p>

          <div className="max-w-md">
            <CustomInput<DeleteAccountForm>
              control={control}
              name="password"
              type="password"
              label={deleteAccount.passwordLabel}
            />
          </div>

          <div className="mt-4 flex justify-end gap-3">
            <Button
              variant="flat"
              type="button"
              onPress={() => reset({ password: "" })}
              isDisabled={isSubmitting}
            >
              {buttons.reset}
            </Button>
            <Button
              color="danger"
              type="submit"
              isLoading={isSubmitting}
              startContent={<Trash2 size={16} />}
            >
              {deleteAccount.deleteButton}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
