"use client";

import { Card, CardBody, cn } from "@heroui/react";
import React from "react";

export function GovDetailsCard({ className }: { className?: string }) {
  return (
    <Card className={cn("size-full", className)}>
      <CardBody>GovDetailsCard</CardBody>
    </Card>
  );
}
