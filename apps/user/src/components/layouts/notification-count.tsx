"use client";

import { Bell } from "lucide-react";
import React from "react";



export function NotificationCount({ count }: { count: number }) {
  return (
    <span className="relative inline-flex">
      <Bell className="size-5" />
      <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-semibold text-white">
        {count > 99 ? "99+" : count}
      </span>
    </span>
  );
}

