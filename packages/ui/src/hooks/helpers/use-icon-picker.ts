"use client";

import { allIcons } from "@workspace/ui";
import { useEffect, useMemo, useState } from "react";

export function useIconPicker({ searchTerm }: { searchTerm?: string }) {
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 700);

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]);

  const filteredIcons = useMemo(() => {
    return allIcons.filter((icon) => {
      const smallCaseName = icon?.name?.toLowerCase();
      const camelCaseName = icon?.name?.replace(/-/g, "").toLowerCase();
      const smallSearchTerm = debouncedSearchTerm?.toLowerCase() || "";

      const isMatch = smallCaseName.includes(smallSearchTerm);
      const isMatchWithCamelCase = camelCaseName.includes(smallSearchTerm);

      return isMatch || isMatchWithCamelCase;
    });
  }, [debouncedSearchTerm]);

  const isEmpty = useMemo(() => {
    return filteredIcons?.length === 0;
  }, [filteredIcons]);

  return {
    allIcons,
    filteredIcons,
    isEmpty,
  };
}
