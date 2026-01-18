"use client";

import { FooterContactsSchema, footerContactsSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { CustomInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

export function FooterContactsPage() {
  const { locale } = useI18n();

  const { facebook, linkedin, twitter } = locale.user.footer;

  const { control, handleSubmit } = useForm<FooterContactsSchema>({
    resolver: zodResolver(footerContactsSchema()),
  });

  const onSubmit = () => {};

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 px-10 py-10"
    >
      <CustomInput
        control={control}
        name="facebook"
        label={facebook}
        placeholder={facebook}
      />

      <CustomInput
        control={control}
        name="linkedin"
        label={linkedin}
        placeholder={linkedin}
      />

      <CustomInput
        control={control}
        name="twitter"
        label={twitter}
        placeholder={twitter}
      />
    </form>
  );
}
