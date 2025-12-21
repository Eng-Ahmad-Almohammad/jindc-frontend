import Link from "next/link";
import { join } from "path";
import { AnchorHTMLAttributes } from "react";
import { CustomLinkProps } from "src/types";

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
      className={className}
      {...props}
    >
      {children}
    </Link>
  );
}
