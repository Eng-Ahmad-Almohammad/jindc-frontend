"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useGetTreeRange as useGetTreeRangeFromPackages } from "@workspace/hooks";
import type { TreeRangeParams } from "@workspace/hooks";

export type { TreeRangeParams } from "@workspace/hooks";

export function useGetTreeRange({
  params,
  enabled = true,
}: {
  params?: TreeRangeParams;
  enabled?: boolean;
}) {
  return useGetTreeRangeFromPackages({
    params,
    BASE_BACKEND_API,
    enabled,
  });
}
