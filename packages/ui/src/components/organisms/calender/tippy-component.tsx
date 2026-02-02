"use client";

import { Event } from "@workspace/types";
import Image from "next/image";
import React from "react";

export function TippyComponent({ event }: { event: Event }) {
  return (
    <div>
      <h3>{event?.name_ar}</h3>
      {event?.description_ar || event?.description_en}
      <Image
        src={event?.image}
        alt={event?.name_ar}
        width={100}
        height={100}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
