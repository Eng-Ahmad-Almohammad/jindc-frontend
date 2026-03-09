"use client";

import { Pagination } from "@heroui/react";
import { PaginationComponentProps, cn } from "@workspace/ui";
import React, { useMemo } from "react";

export function PaginationComponent({
  totalRecords,
  page,
  pageSize = 24,
  setPage,
  className,
  ...props
}: PaginationComponentProps) {
  const totalPages = useMemo(
    () => Math.ceil((totalRecords || 0) / (pageSize || 1)),
    [totalRecords, pageSize],
  );

  if (!totalRecords || totalRecords <= pageSize) return null;

  return (
    <Pagination
      variant="faded"
      showControls
      color="primary"
      page={page}
      initialPage={1}
      showShadow
      siblings={2}
      onChange={setPage}
      className={cn("mx-auto my-10 col-span-full", className)}
      classNames={{
        next: "rtl:rotate-180 cursor-pointer",
        prev: "rtl:rotate-180 cursor-pointer",
        item: "cursor-pointer",
        chevronNext: "rtl:rotate-180 cursor-pointer",
        forwardIcon: "rtl:rotate-180 cursor-pointer",
      }}
      {...props}
      total={totalPages}
    />
  );
}
