import { LangKey } from "@jindc/i18n";
import { redirect } from "next/navigation";
import React from "react";

export default async function Page() {
  redirect(LangKey.ARABIC);

  return (
    <section className="flex min-h-screen w-full flex-col items-center justify-center">
      Redirecting...
    </section>
  );
}
