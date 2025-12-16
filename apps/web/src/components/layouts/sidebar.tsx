"use client";

import { Button } from "@heroui/react";
import { Menu } from "lucide-react";
import React, { Fragment } from "react";

export function Sidebar() {
  return (
    <Fragment>
      <Button
        variant="light"
        startContent={<Menu className="size-5" />}
        size="sm"
        isIconOnly
      />
    </Fragment>
  );
}
