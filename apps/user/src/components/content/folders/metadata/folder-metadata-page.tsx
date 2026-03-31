"use client";

import { useI18n } from "@workspace/i18n";
import React from "react";
import { MetadataForm } from "@/components";

export function FolderMetadataPage() {
  const { locale } = useI18n();
  const folderTabs = (
    locale.user.datasets as {
      folderTabs?: { metadata?: string; metadataPlaceholder?: string };
    }
  ).folderTabs;

  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-lg font-bold">{folderTabs?.metadata ?? "Metadata"}</h3>
        <MetadataForm />
    </section>
  );
}
