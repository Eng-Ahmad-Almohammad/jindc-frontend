"use client";
import { Pagination } from "@heroui/react";
import React from "react";

export function PaginationComponent({
  total,
  page,
  onChange,
}: {
  total: number;
  page: number;
  onChange: (page: number) => void;
}) {
  return (
    <Pagination
      color="primary"
      isCompact
      showShadow
      className="mx-auto my-5 flex justify-center items-center"
      page={page}
      total={total}
      onChange={onChange}
    />
  );
}
