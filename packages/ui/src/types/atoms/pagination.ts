import { PaginationProps } from "@heroui/react";

export type PaginationComponentProps = Omit<PaginationProps, "total"> & {
  totalRecords: number;
  page: number;
  pageSize: number;
  setPage: (page: number) => void;
};
