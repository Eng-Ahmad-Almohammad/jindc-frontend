"use client";

import { KPIsListings } from "@/components";
import React from "react";

export function TopicKpisTab({ topicId }: { topicId: string }) {
  return (
    <KPIsListings
      entityId={topicId}
      place="topic"
    />
  );
}
