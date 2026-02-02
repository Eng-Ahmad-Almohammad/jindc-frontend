"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export const useSearchParamsHandler = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Function to create a new query string
  const createQueryString = useCallback(
    (params: Record<string, string | boolean | undefined>) => {
      const newParams = new URLSearchParams(searchParams.toString());

      // Update or add new parameters
      Object.entries(params).forEach(([name, value]) => {
        if (value === undefined || value === null) {
          newParams.delete(name);
        } else {
          newParams.set(name, String(value));
        }
      });

      // Replace + with %20 for proper URL encoding of spaces
      return newParams.toString().replace(/\+/g, "%20");
    },
    [searchParams],
  );

  // Function to append a new query string
  const appendQueryString = (params: Record<string, string | boolean | undefined>) => {
    router.push(pathname + "?" + createQueryString(params));
  };

  // Function to remove a searchParam
  const removeSearchParam = (key: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(key);

    // Replace + with %20 for proper URL encoding of spaces
    router.replace(`?${params.toString().replace(/\+/g, "%20")}`, {
      scroll: false,
    });
  };

  // Function to remove a searchParam
  const clearSearchParams = () => {
    router.replace("?", { scroll: false });
  };

  return {
    appendQueryString,
    removeSearchParam,
    clearSearchParams,
    createQueryString,
  };
};
