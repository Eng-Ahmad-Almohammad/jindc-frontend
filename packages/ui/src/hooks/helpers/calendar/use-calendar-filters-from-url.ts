"use client";

import { useSearchParamsHandler } from "@workspace/hooks";
import type { EventFilters } from "@workspace/ui";
import { useCallback, useMemo, useRef } from "react";

const FILTER_KEYS = ["search", "topic", "section", "recurrence"] as const;

/**
 * Reads calendar filter state from URL search params and provides setters that update the URL.
 * setFilters is stable (ref-based) to avoid re-running child effects and causing URL update loops.
 */
export function useCalendarFiltersFromUrl() {
  const {
    replaceQueryString,
    removeSearchParam,
    clearSearchParams,
    searchParams,
  } = useSearchParamsHandler();

  const filters = useMemo<EventFilters>(() => {
    const search = searchParams.get("search") ?? undefined;
    const topic = searchParams.get("topic") ?? undefined;
    const section = searchParams.get("section") ?? undefined;
    const recurrence = searchParams.get("recurrence") ?? undefined;
    return { search, topic, section, recurrence };
  }, [searchParams]);

  const ref = useRef({
    searchParams,
    replaceQueryString,
    removeSearchParam,
    clearSearchParams,
  });
  ref.current = {
    searchParams,
    replaceQueryString,
    removeSearchParam,
    clearSearchParams,
  };

  const setFilters = useCallback((next: EventFilters) => {
    const { searchParams: sp, replaceQueryString: rqs } = ref.current;
    const merged: Record<string, string | undefined> = {};
    sp.forEach((value, key) => {
      merged[key] = value;
    });
    FILTER_KEYS.forEach((key) => {
      const v = next[key];
      if (v === undefined || v === "") {
        merged[key] = undefined;
      } else {
        merged[key] = v;
      }
    });
    rqs(merged);
  }, []);

  const removeFilter = useCallback((key: string) => {
    ref.current.removeSearchParam(key);
  }, []);

  const clearFilters = useCallback(() => {
    const {
      searchParams: sp,
      clearSearchParams: clear,
      replaceQueryString: rqs,
    } = ref.current;
    const rest: Record<string, string> = {};
    sp.forEach((value, key) => {
      if (!FILTER_KEYS.includes(key as (typeof FILTER_KEYS)[number])) {
        rest[key] = value;
      }
    });
    if (Object.keys(rest).length === 0) {
      clear();
    } else {
      rqs(rest);
    }
  }, []);

  return { filters, setFilters, removeFilter, clearFilters };
}
