"use client";

import { PressEvent } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { useRouter, useSearchParams } from "next/navigation";
import { join } from "path";

interface CustomRouterOptions {
  isFullUrl?: boolean;
  isExternal?: boolean;
  params?: Record<string, string>;
  preserveSearch?: boolean; // new flag to explicitly preserve current params
}

export function useCustomRouter() {
  const nextRouter = useRouter();
  const { lang } = useI18n();
  const searchParams = useSearchParams();

  const push = ({
    href,
    options = { preserveSearch: true },
    event,
  }: {
    href: string;
    event?: React.MouseEvent | PressEvent;
    options?: CustomRouterOptions;
  }) => {
    let finalHref = href;
    const currentParams = new URLSearchParams(searchParams.toString());

    if (options?.params) {
      Object.entries(options.params).forEach(([key, value]) => {
        currentParams.set(key, value);
      });
    }

    if (options?.preserveSearch || options?.params) {
      const queryString = currentParams.toString();
      if (queryString) finalHref += `?${queryString}`;
    }

    if (event?.ctrlKey || event?.metaKey) {
      const isFullUrl = href?.startsWith("http");

      window.open(isFullUrl ? href : join(`/${lang}`, finalHref), "_blank");
      return;
    }

    if (options?.isExternal) return window.open(finalHref, "_blank");

    if (options?.isFullUrl) return nextRouter.push(finalHref);

    const route = join(`/${lang}`, finalHref);
    nextRouter.push(route);
  };

  return {
    push,
  };
}
