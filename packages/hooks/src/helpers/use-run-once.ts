/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useRef } from "react";

export function useRunOnce({
  callback,
  dependencies = [],
}: {
  callback: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dependencies?: any[];
}) {
  const hasRun = useRef(false);

  useEffect(() => {
    if (!hasRun.current) {
      callback();
      hasRun.current = true;
    }
  }, [callback, ...dependencies]);
}
