import { AuditLogsListings, AuditLogsPageBreadcrumbs } from "@/components";
import React from "react";

export default function Page() {
  return (
    <section className="m-7 p-4">
      <AuditLogsPageBreadcrumbs />
      <AuditLogsListings />
    </section>
  );
}
