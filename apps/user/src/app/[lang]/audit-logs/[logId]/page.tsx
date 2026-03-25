import { AuditLogDetailsBreadcrumbs, AuditLogDetailsView } from "@/components";
import React from "react";

export default function Page() {
  return (
    <section className="w-full flex flex-col gap-4 m-7 p-4">
      <AuditLogDetailsBreadcrumbs />
      <AuditLogDetailsView />
    </section>
  );
}
