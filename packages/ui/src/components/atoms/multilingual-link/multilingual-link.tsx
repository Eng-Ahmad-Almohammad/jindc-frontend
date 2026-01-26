"use client";

import { MultilingualLinkProps } from "@workspace/ui";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { join } from "path";
import { AnchorHTMLAttributes } from "react";
import React from "react";

export function MultilingualLink({
  children,
  href,
  lang,
  className = "",
  isExternal = false,
  preserveParams = true,
  ...props
}: MultilingualLinkProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const searchParams = useSearchParams();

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
      {...props}
    >
      {children}
    </Link>
  );
}
