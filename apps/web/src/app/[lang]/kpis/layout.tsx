"use client";

import React, { ReactNode, useEffect } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Hide header and footer
    const header = document.querySelector("header");
    const footer = document.querySelector("footer");
    if (header) header.style.display = "none";
    if (footer) footer.style.display = "none";
    document.body.style.overflow = "hidden";

    return () => {
      // Restore on unmount
      if (header) header.style.display = "";
      if (footer) footer.style.display = "";
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen bg-white dark:bg-black-1 z-50 overflow-auto">
      {children}
    </div>
  );
}
