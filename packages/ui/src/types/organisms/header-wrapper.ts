import { ReactNode } from "react";

export type HeaderWrapperProps = {
  children?: ReactNode;
  className?: string;
  classNames?: {
    base?: string;
    innerWrapper?: string;
  };
};
