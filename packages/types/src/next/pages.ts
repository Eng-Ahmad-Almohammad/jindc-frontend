import { ReactNode } from "react";

export type LayoutCustomProps<T = unknown> = {
  params: Promise<T & { lang: string }>;
  children: ReactNode;
};

export type PageCustomProps<T = unknown> = {
  params: Promise<T & { lang: string }>;
};
