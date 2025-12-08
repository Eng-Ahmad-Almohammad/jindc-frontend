import { getLocales } from "@jindc/i18n";
import { PageCustomProps } from "@jindc/types";
import React from "react";

export default async function Page({ params }: PageCustomProps) {
  const { lang } = await params;
  const locale = getLocales(lang);

  return <div>Home Page: {locale?.web?.header?.welcome}</div>;
}
