"use client";

import { cn } from "@workspace/ui";
import NextError from "next/error";
import React from "react";

export default function NotFoundPage() {
  return (
    <html>
      <body
        className={cn(
          `w-full max-w-screen overflow-x-hidden flex h-fit flex-col antialiased`,
        )}
      >
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
