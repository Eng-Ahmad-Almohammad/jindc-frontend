"use client";

import { isAuthorized } from "@/auth";
import { BASE_BACKEND_API } from "@/constants";
import { useGetFaqs } from "@/hooks";
import { useAuthStore } from "@/stores";
import {
  Accordion,
  AccordionItem,
  Button,
  Spinner,
  useDisclosure,
} from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { FeatureBlockedMessage } from "@workspace/ui";
import { Plus } from "lucide-react";
import React, { useMemo } from "react";

import { FaqModal } from "./faq-modal";
import { FooterFaq } from "./footer-faq";

const FAQ_WRITE_PERMISSION = "cms.faq.write_faq";

export function FaqSection() {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const addModalDisclosure = useDisclosure();

  const canWriteFaq = useMemo(
    () =>
      isAuthorized({
        permissions: [FAQ_WRITE_PERMISSION],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const { data: faqsResponse, isPending } = useGetFaqs({
    BASE_BACKEND_API: BASE_BACKEND_API,
  });

  const { faq, addFaq, emptyFaqs } = locale.user.footer;

  const faqs = faqsResponse?.data || [];
  const isEmpty = !isPending && faqs.length === 0;

  if (!canWriteFaq) {
    return <FeatureBlockedMessage feature={faq} />;
  }

  return (
    <Accordion variant="bordered">
      <AccordionItem
        key="faq"
        title={<p className="font-semibold text-gray-500">{faq}</p>}
        classNames={{
          content: "flex flex-col gap-4",
        }}
      >
        <Button
          color="primary"
          variant="bordered"
          size="sm"
          onPress={addModalDisclosure.onOpen}
          className="ms-auto w-fit"
          startContent={<Plus className="size-4" />}
        >
          {addFaq}
        </Button>

        {isPending && (
          <Spinner color="primary" size="lg" className="mx-auto my-4" />
        )}

        {isEmpty && (
          <p className="my-20 text-center text-gray-500">{emptyFaqs}</p>
        )}

        {!isPending && faqs.length > 0 && (
          <section className="flex flex-col gap-3">
            {faqs.map((item) => (
              <FooterFaq key={item.id} faq={item} />
            ))}
          </section>
        )}

        <FaqModal
          isOpen={addModalDisclosure.isOpen}
          onOpenChange={addModalDisclosure.onOpenChange}
          onClose={addModalDisclosure.onClose}
          action="create"
        />
      </AccordionItem>
    </Accordion>
  );
}
