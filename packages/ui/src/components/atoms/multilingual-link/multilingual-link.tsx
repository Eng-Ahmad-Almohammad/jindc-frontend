"use client";

import { setLangCookie, useI18n, useLangCookieAction } from "@workspace/i18n";
import { MultilingualLinkProps } from "@workspace/ui";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { join } from "path";
import { AnchorHTMLAttributes } from "react";
import React from "react";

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
      const targetHref = join(
        `/${lang}/`,
        href,
        preserveParams ? `?${searchParams.toString()}` : "",
      );
      router.push(targetHref);
    }
    onClick?.(e);
  };

  return (
    <Link
      href={
        isExternal
          ? href
          : join(
              `/${lang}/`,
              href,
              preserveParams ? `?${searchParams.toString()}` : "",
            )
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
