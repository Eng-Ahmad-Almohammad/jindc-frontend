"use client";

import React, { useEffect } from "react";

const FLEXMONSTER_CDN = "https://cdn.flexmonster.com/";

export function FlexmonsterThemeLoader({
  children,
  theme = "light",
}: {
  children: React.ReactNode;
  theme?: "light" | "dark";
}) {
  useEffect(() => {
    // إزالة أي CSS قديم
    const prevLinks = document.querySelectorAll(
      'link[href*="flexmonster.min.css"], link[href*="flexmonster.css"]',
    );
    prevLinks.forEach((link) => link.remove());

    // إضافة CSS الثيم الجديد
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.type = "text/css";
    link.href =
      theme === "dark"
        ? `${FLEXMONSTER_CDN}theme/midnight/flexmonster.min.css`
        : `${FLEXMONSTER_CDN}flexmonster.min.css`;
    document.head.appendChild(link);
  }, [theme]);

  return <>{children}</>;
}
