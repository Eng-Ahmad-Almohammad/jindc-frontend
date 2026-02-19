"use client";

import { isAuthorized } from "@/auth";
import { FooterSocialMediaLink, SocialMediaLinkModal } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { useGetSocialMediaLinks } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Button, Spinner, useDisclosure } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { UnauthorizedAlert } from "@workspace/ui";
import { Plus } from "lucide-react";
import React, { useMemo } from "react";

export function FooterContactsPage() {
  const { locale } = useI18n();
  const addModalDisclosure = useDisclosure();
  const { permissionsMatrix } = useAuthStore();

  const { data: linksResponse, isPending } = useGetSocialMediaLinks({
    BASE_BACKEND_API: BASE_BACKEND_API,
  });

  const { addSocialMediaLink, emptySocialMediaLinks } = locale.user.footer;

  const links = linksResponse?.data || [];
  const isEmpty = links.length === 0;

  const canWriteContactUs = useMemo(
    () =>
      isAuthorized({
        permissions: ["cms.socialmedia.write_socialmedia"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  if (isPending)
    return <Spinner color="primary" size="lg" className="mx-auto my-20" />;

  if (!canWriteContactUs) {
    return <UnauthorizedAlert />;
  }

  return (
    <section className="flex flex-col gap-7 px-5">
      <Button
        size="sm"
        color="primary"
        className="ms-auto"
        startContent={<Plus className="size-4" />}
        onPress={addModalDisclosure.onOpen}
      >
        {addSocialMediaLink}
      </Button>

      {isEmpty && (
        <p className="my-20 text-center text-gray-500">
          {emptySocialMediaLinks}
        </p>
      )}

      {!isEmpty &&
        links?.map((link) => (
          <FooterSocialMediaLink key={link.id} link={link} />
        ))}

      <SocialMediaLinkModal
        isOpen={addModalDisclosure.isOpen}
        onOpenChange={addModalDisclosure.onOpenChange}
        onClose={addModalDisclosure.onClose}
        action="create"
      />
    </section>
  );
}
