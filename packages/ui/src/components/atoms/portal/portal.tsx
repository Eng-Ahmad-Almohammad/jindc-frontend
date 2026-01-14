/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { PortalProps } from "@workspace/ui";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export function Portal({ children, containerId }: PortalProps) {
  const [container, setContainer] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const element = document.getElementById(containerId);

    setContainer(element);
  }, [containerId]);

  if (!container) {
    return null;
  }

  return createPortal(children, container);
}
