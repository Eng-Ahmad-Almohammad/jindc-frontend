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
  const isPlainText =
    typeof content === "string" || typeof content === "number";

  return (
    <Card className="border border-default-200  shadow-sm">
      <CardBody className="gap-2 p-5">
        <div className="flex items-center gap-2 text-default-600">
          {icon}
          <span className="text-sm font-medium">{title}</span>
        </div>
        {isPlainText ? (
          <p className="text-xl font-medium text-start">{content}</p>
        ) : (
          <div className="text-start">{content}</div>
        )}
      </CardBody>
    </Card>
  );
}
