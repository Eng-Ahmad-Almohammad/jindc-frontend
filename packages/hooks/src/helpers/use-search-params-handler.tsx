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

  // Function to append/update query string (adds a new history entry).
  const appendQueryString = useCallback(
    (params: Record<string, string | boolean | undefined>) => {
      router.push(pathname + "?" + createQueryString(params));
    },
    [pathname, router, createQueryString],
  );

  // Function to replace current URL with updated query string (no new history entry).
  const replaceQueryString = useCallback(
    (params: Record<string, string | boolean | undefined>) => {
      const query = createQueryString(params);
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, createQueryString],
  );

  // Function to remove a search param while preserving pathname.
  const removeSearchParam = useCallback(
    (key: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.delete(key);
      const query = params.toString().replace(/\+/g, "%20");
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams],
  );

  // Function to clear all search params while preserving pathname.
  const clearSearchParams = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  return {
    appendQueryString,
    replaceQueryString,
    removeSearchParam,
    clearSearchParams,
    createQueryString,
    searchParams,
  };
};
