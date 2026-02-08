"use client";

import { isAuthorized } from "@/auth";
import { useDeleteSocialMediaLink } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Button, addToast, useDisclosure } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { SocialMediaLink } from "@workspace/types";
import { ConfirmationModal, UnauthorizedAlert, cn } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { Edit2, Trash2 } from "lucide-react";
import React, { useMemo } from "react";

import { SocialMediaLinkModal } from "./social-media-link-modal";

type FooterSocialMediaLinkProps = {
  link: SocialMediaLink;
};

export function FooterSocialMediaLink({ link }: FooterSocialMediaLinkProps) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const deleteDisclosure = useDisclosure();
  const editDisclosure = useDisclosure();
  const { permissionsMatrix } = useAuthStore();

  const { mutateAsync: deleteLink, isPending: isDeleting } =
    useDeleteSocialMediaLink();

  const { deleteSocialMediaLink: deleteLabel } = locale.user.footer;
  const { buttons } = locale.common.global;

  const LucideIcon = link?.icon ? getLucideIconComponent(link.icon) : null;

  const { canEditSocialMedia } = useMemo(
    () => ({
      canEditSocialMedia: isAuthorized({
        permissions: ["cms.socialmedia.write_socialmedia"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  const handleDelete = async () => {
    const response = await deleteLink({
      id: link?.id || "",
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      deleteDisclosure.onClose();

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetSocialMediaLinks"],
        });
      }, 500);
    }
  };

  if (!canEditSocialMedia) {
    return <UnauthorizedAlert />;
  }

  return (
    <section
      className={cn(
        "flex flex-col justify-between gap-2 border border-gray-400",
        "bg-gray-100 rounded-xl p-3",
      )}
    >
      <div className="flex items-center gap-3 w-fit">
        {LucideIcon && <LucideIcon className="size-6" />}

        <a
          href={link?.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 truncate text-primary underline"
        >
          {link?.url}
        </a>
      </div>

      <section className="flex justify-end gap-2">
        <Button
          size="sm"
          color="primary"
          variant="flat"
          onPress={editDisclosure.onOpen}
          endContent={<Edit2 className="size-4" />}
        >
          {buttons?.edit}
        </Button>

        <Button
          size="sm"
          color="danger"
          variant="flat"
          onPress={deleteDisclosure.onOpen}
          isLoading={isDeleting}
          isDisabled={isDeleting}
          endContent={<Trash2 className="size-4" />}
        >
          {buttons?.delete}
        </Button>
      </section>

      <SocialMediaLinkModal
        isOpen={editDisclosure.isOpen}
        onOpenChange={editDisclosure.onOpenChange}
        onClose={editDisclosure.onClose}
        action="update"
        link={link}
      />

      <ConfirmationModal
        title={deleteLabel?.title}
        content={deleteLabel?.description}
        isOpen={deleteDisclosure.isOpen}
        onOpenChange={deleteDisclosure.onOpenChange}
        confirmBtn={{
          onPress: handleDelete,
          isLoading: isDeleting,
        }}
        declineBtn={{
          onPress: deleteDisclosure.onClose,
          isDisabled: isDeleting,
          disabled: isDeleting,
        }}
      />
    </section>
  );
}
