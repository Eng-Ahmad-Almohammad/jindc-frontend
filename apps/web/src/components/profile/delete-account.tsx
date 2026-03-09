"use client";

import { clearSession } from "@/actions";
import { useDeleteCurrentCitizenAccount, useGetCurrentCitizenProfile } from "@/hooks";
import { DeleteAccountSchema, deleteAccountSchema } from "@/schemas";
import { Button, addToast, useDisclosure } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { WebRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ConfirmationModal, PasswordInput } from "@workspace/ui";
import { Trash2 } from "lucide-react";
import { signOut } from "next-auth/react";
import React from "react";
import { useForm } from "react-hook-form";
import { DeleteAccountSkeleton } from "./delete-account-skeleton";

export function ProfileDeleteAccount() {
  const { locale, lang } = useI18n();
  const { deleteAccount } = locale.web.profile;
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const { isLoading: isProfileLoading } = useGetCurrentCitizenProfile();
  const { mutateAsync: deleteCurrentAccount, isPending: isDeletePending } =
    useDeleteCurrentCitizenAccount();

  const {
    control,
    handleSubmit,
    reset,
    trigger,
    formState: { isSubmitting },
  } = useForm<DeleteAccountSchema>({
    mode: "onTouched",
    resolver: zodResolver(deleteAccountSchema({ locale })),
    defaultValues: {
      password: "",
    },
  });

  const onRequestDelete = async () => {
    const isValid = await trigger();
    if (isValid) onOpen();
  };

  const onSubmit = async (data: DeleteAccountSchema) => {
    const response = await deleteCurrentAccount({ password: data.password });

    addToast({
      title:
        response?.message ??
        (response?.success
          ? locale.toasts.SUCCEEDED
          : locale.toasts.ERROR_OCCURRED),
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      onOpenChange();
      await clearSession();
      await signOut({ redirect: false });
      window.location.href = `/${lang}${WebRoutes.LOGIN_PAGE}`;
    } else {
      reset({ password: "" });
    }
  };

  const onConfirmDelete = () => {
    handleSubmit(onSubmit)();
  };

  if (isProfileLoading) {
    return <DeleteAccountSkeleton />;
  }

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onRequestDelete();
        }}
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
            <PasswordInput<DeleteAccountSchema>
              control={control}
              name="password"
              label={deleteAccount.passwordLabel}
              isRequired
              classNames={{ inputWrapper: "bg-white" }}
            />
          </div>

          <div className="mt-4 flex justify-start gap-3">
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

      <ConfirmationModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        title={deleteAccount.confirmModalTitle}
        content={deleteAccount.confirmModalMessage}
        confirmBtn={{
          text: deleteAccount.confirmButton,
          color: "danger",
          isLoading: isDeletePending,
          onPress: onConfirmDelete,
          startContent: <Trash2 size={16} />,
        }}
        declineBtn={{
          text: deleteAccount.cancelButton,
          variant: "flat",
          onPress: () => onOpenChange(),
        }}
      />
    </>
  );
}
