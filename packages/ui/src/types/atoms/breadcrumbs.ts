import { BreadcrumbsProps } from "@heroui/react";

export type Breadcrumb = {
  route: string;
  title: string;
};

export type BreadcrumbsComponentProps = BreadcrumbsProps & {
  crumbs?: Breadcrumb[];
  className?: string;
};
