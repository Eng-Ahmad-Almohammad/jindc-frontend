"use client";

import { setLangCookie, useI18n, useLangCookieAction } from "@workspace/i18n";
import { MultilingualLinkProps } from "@workspace/ui";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnchorHTMLAttributes } from "react";
import React from "react";

/** Locale-prefixed path + optional query; avoids Node `path` (Turbopack file-tracing warnings). */
function buildLocalizedHref({
  lang,
  href,
  preserveParams,
  searchParams,
}: {
  lang: string;
  href: string;
  preserveParams: boolean;
  searchParams: ReturnType<typeof useSearchParams>;
}): string {
  const path = href.startsWith("/")
    ? `/${lang}${href === "/" ? "" : href}`
    : `/${lang}/${href}`;
  const query =
    preserveParams && searchParams.toString()
      ? `?${searchParams.toString()}`
      : "";
  return `${path}${query}`;
}

async function persistLangCookie({
  lang,
  action,
}: {
  lang: "ar" | "en";
  action: ((arg: { lang: "ar" | "en" }) => Promise<void>) | null;
}) {
  if (action) {
    await action({ lang });
  } else {
    setLangCookie({ lang });
  }
}

export function MultilingualLink({
  children,
  href,
  lang,
  className = "",
  isExternal = false,
  preserveParams = true,
  onClick,
  ...props
}: MultilingualLinkProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { lang: currentLang } = useI18n();
  const setLangCookieAction = useLangCookieAction();

  const handleClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isLangSwitch = !isExternal && lang !== currentLang;
    if (isLangSwitch) {
      e.preventDefault();
      await persistLangCookie({
        lang,
        action: setLangCookieAction,
      });
      const targetHref = buildLocalizedHref({
        lang,
        href,
        preserveParams,
        searchParams,
      });
      router.push(targetHref);
    }
    onClick?.(e);
  };

  return (
    <Link
      href={
        isExternal
          ? href
          : buildLocalizedHref({
              lang,
              href,
              preserveParams,
              searchParams,
            })
      }
      target={isExternal ? "_blank" : undefined}
      className={className}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Link>
  );
}
