"use client";

import { isAuthorized } from "@/auth";
import { FooterPolicy, PolicyModal } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { useGetPolicies } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Button, Spinner } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Policy } from "@workspace/types";
import { UnauthorizedAlert } from "@workspace/ui";
import { PaginationComponent } from "@workspace/ui";
import { Plus } from "lucide-react";
import React, { useMemo, useState } from "react";

export function FooterPoliciesPage() {
  const { locale } = useI18n();
  const modalDisclosure = useDisclosure();
  const { permissionsMatrix } = useAuthStore();
  const [page, setPage] = useState(1);
  const [currentPolicy, setCurrentPolicy] = useState<Policy | null>(null);

  const { data: policies, isPending } = useGetPolicies({
    BASE_BACKEND_API: BASE_BACKEND_API,
    page,
    pageSize: paginationLimit?.policies,
  });

  const { addPolicy, emptyPolicies } = locale.user.footer;

  const isEmpty = policies?.data?.length === 0;

  const canWritePolicyPage = useMemo(
    () =>
      isAuthorized({
        permissions: ["cms.policypage.write_policypage"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  if (isPending)
    return <Spinner color="primary" size="lg" className="mx-auto my-20" />;

  if (!canWritePolicyPage) {
    return <UnauthorizedAlert />;
  }

  return (
    <section className="flex flex-col gap-7 px-5">
      <Button
        size="sm"
        color="primary"
        className="ms-auto"
        startContent={<Plus className="size-4" />}
        onPress={() => {
          setCurrentPolicy(null);
          modalDisclosure.onOpen();
        }}
      >
        {addPolicy}
      </Button>

      {isEmpty && (
        <p className="my-10 text-center text-gray-500">{emptyPolicies}</p>
      )}

      {!isEmpty &&
        policies?.data?.map((policy) => (
          <FooterPolicy
            key={policy.id}
            policy={policy}
            setCurrentPolicy={setCurrentPolicy}
            onEditOpen={modalDisclosure.onOpen}
          />
        ))}

      <PaginationComponent
        className="mx-auto my-5"
        page={page}
        totalRecords={policies?.count ?? 0}
        pageSize={paginationLimit?.policies}
        setPage={setPage}
      />

      <PolicyModal
        isOpen={modalDisclosure.isOpen}
        onOpenChange={modalDisclosure.onOpenChange}
        onClose={modalDisclosure.onClose}
        currentPolicy={currentPolicy}
        setCurrentPolicy={setCurrentPolicy}
      />
    </section>
  );
}
