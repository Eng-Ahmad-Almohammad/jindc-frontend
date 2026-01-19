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
    <div className="flex justify-center items-center">
      <Pagination
        color="primary"
        isCompact
        showShadow
        className="mx-auto my-5"
        page={page}
        total={total}
        onChange={onChange}
      />
    </div>
  );
}
