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
    return allIcons.filter((icon) =>
      icon.name
        .toLowerCase()
        .includes(debouncedSearchTerm?.toLowerCase() || ""),
    );
  }, [debouncedSearchTerm]);

  return {
    allIcons,
    filteredIcons,
  };
}
