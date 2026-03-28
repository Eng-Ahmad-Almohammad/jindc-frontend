"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useGetTreeRange as useGetTreeRangeFromPackages } from "@workspace/hooks";
import type { TreeRangeParams } from "@workspace/hooks";

export type { TreeRangeParams } from "@workspace/hooks";

export function useGetTreeRange(params?: TreeRangeParams) {
  return useGetTreeRangeFromPackages({
    params,
    BASE_BACKEND_API,
  });
}
