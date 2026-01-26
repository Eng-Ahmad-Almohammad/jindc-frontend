import { Lang } from "@workspace/i18n";
import { ReactNode } from "react";

export interface MultilingualLinkProps {
  children: ReactNode;
  href: string;
  lang: Lang;
  className?: string;
  isExternal?: boolean;
  preserveParams?: boolean;
}
