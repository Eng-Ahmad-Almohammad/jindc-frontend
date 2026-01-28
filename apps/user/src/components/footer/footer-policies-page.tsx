"use client";

import { FooterPolicy, PolicyModal } from "@/components";
import { useGetPolicies } from "@/hooks";
import { Button, Spinner } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { PaginationComponent } from "@workspace/ui";
import { Plus } from "lucide-react";
import React, { useState } from "react";

export function FooterPoliciesPage() {
  const { locale } = useI18n();
  const addModalDisclosure = useDisclosure();
  const [page, setPage] = useState(1);

  const { data: policies, isPending } = useGetPolicies({
    page,
    pageSize: paginationLimit?.policies,
  });

  const { addPolicy, emptyPolicies } = locale.user.footer;

  const isEmpty = policies?.data?.length === 0;

  if (isPending)
    return <Spinner color="primary" size="lg" className="mx-auto my-20" />;

  return (
    <section className="flex flex-col gap-7 px-5">
      <Button
        size="sm"
        color="primary"
        className="ms-auto"
        startContent={<Plus className="size-4" />}
        onPress={addModalDisclosure.onOpen}
      >
        {addPolicy}
      </Button>

      {isEmpty && (
        <p className="my-10 text-center text-gray-500">{emptyPolicies}</p>
      )}

      {!isEmpty &&
        policies?.data?.map((policy) => (
          <FooterPolicy key={policy.id} policy={policy} />
        ))}

      <PaginationComponent
        className="mx-auto my-5"
        page={page}
        totalRecords={policies?.count ?? 0}
        pageSize={paginationLimit?.policies}
        setPage={setPage}
      />

      <PolicyModal
        isOpen={addModalDisclosure.isOpen}
        onOpenChange={addModalDisclosure.onOpenChange}
        onClose={addModalDisclosure.onClose}
        action="create"
      />
    </section>
  );
}
