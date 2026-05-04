"use client";

import { PressEvent } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { useRouter } from "next/navigation";

interface CustomRouterOptions {
  isFullUrl?: boolean;
  isExternal?: boolean;
  params?: Record<string, string>;
  preserveParams?: boolean;
}

/** Builds a locale-prefixed path without the Node `path` module (Turbopack-safe). */
function buildLocalePath({
  lang,
  href,
}: {
  lang: string;
  href: string;
}): string {
  const normalized = href.startsWith("/") ? href : `/${href}`;
  return `/${lang}${normalized === "/" ? "" : normalized}`;
}

export function useCustomRouter() {
  const nextRouter = useRouter();
  const { lang } = useI18n();

  const push = ({
    href,
    options = { preserveParams: true },
    event,
  }: {
    href: string;
    event?: React.MouseEvent | PressEvent;
    options?: CustomRouterOptions;
  }) => {
    let finalHref = href;

    if (options?.preserveParams || options?.params) {
      const currentParams = new URLSearchParams(window.location.search);

      if (options.params) {
        Object.entries(options.params).forEach(([key, value]) => {
          currentParams.set(key, value);
        });
      }

      const queryString = currentParams.toString();
      if (queryString) finalHref += `?${queryString}`;
    }

    if (event?.ctrlKey || event?.metaKey) {
      const isFullUrl = href?.startsWith("http");
      window.open(
        isFullUrl ? href : buildLocalePath({ lang, href: finalHref }),
        "_blank",
      );
      return;
    }

    if (options?.isExternal) return window.open(finalHref, "_blank");

    if (options?.isFullUrl) return nextRouter.push(finalHref);

    nextRouter.push(buildLocalePath({ lang, href: finalHref }));
  };

  return {
    push,
  };
}
