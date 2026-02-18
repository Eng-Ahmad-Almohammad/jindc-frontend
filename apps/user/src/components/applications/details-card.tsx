"use client";
import { Card, CardBody } from "@heroui/react";
import React from "react";

export function DetailsCard({
  icon,
  title,
  content,
}: {
  icon: React.ReactNode;
  title: string;
  content: React.ReactNode;
}) {
  return (
    <Card className="border border-default-200 bg-white shadow-sm">
      <CardBody className="gap-2 p-5">
        <div className="flex items-center gap-2 text-default-600">
          {icon}
          <span className="text-sm font-medium">{title}</span>
        </div>
        <p className="text-2xl font-medium text-start">{content}</p>
      </CardBody>
    </Card>
  );
}
