"use client";
import React from "react";

export function WebTitle({ title }: { title: string }) {
  return (
    <h2 className="text-2xl font-bold text-gray-1 dark:text-gray-6 mb-4">
      {title}
    </h2>
  );
}
