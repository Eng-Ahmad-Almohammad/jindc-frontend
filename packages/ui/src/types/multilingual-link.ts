import { Lang } from "@workspace/i18n";
import { ReactNode } from "react";

export interface CustomLinkProps {
  children: ReactNode;
  href: string;
  lang: Lang;
  className?: string;
  isExternal?: boolean;
}
