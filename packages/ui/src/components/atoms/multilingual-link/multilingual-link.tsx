import { CustomLinkProps } from "@workspace/ui";
import Link from "next/link";
import { join } from "path";
import { AnchorHTMLAttributes } from "react";
import React from "react";

export function MultilingualLink({
  children,
  href,
  lang,
  className = "",
  isExternal = false,
  ...props
}: CustomLinkProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link
      href={isExternal ? href : join(`/${lang}/`, href)}
      target={isExternal ? "_blank" : undefined}
      className={className}
      {...props}
    >
      {children}
    </Link>
  );
}
