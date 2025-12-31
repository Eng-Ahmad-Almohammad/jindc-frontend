"use client";

import { Card, CardBody, cn } from "@heroui/react";
import React from "react";

export function GovMapCard({ className }: { className?: string }) {
  return (
    <Card className={cn("size-full", className)}>
      <CardBody>GovMapCard</CardBody>
    </Card>
  );
}
