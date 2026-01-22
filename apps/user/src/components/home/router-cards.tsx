"use client";

import { Card, CardBody, CardHeader } from "@heroui/react";
import { useCustomRouter } from "@workspace/hooks";
import { LucideIcon } from "lucide-react";
import React from "react";

export interface RouterCardItem {
  key: string;
  route: string;
  icon: LucideIcon;
  label: string;
}

interface RouterCardsProps {
  items: RouterCardItem[];
}

/**
 * A reusable component that renders a grid of pressable cards for navigation.
 * Each card displays an icon and a label, and navigates to the specified route when pressed.
 */
export function RouterCards({ items }: RouterCardsProps) {
  const { push } = useCustomRouter();

  const handleCardPress = (route: string) => {
    push({ href: route, options: { preserveParams: false } });
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {items?.map((item) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.key}
            isPressable
            shadow="sm"
            className="min-h-40 transition-all hover:scale-[1.02] hover:shadow-md"
            onPress={() => handleCardPress(item.route)}
          >
            <CardHeader className="flex items-center justify-center pt-6">
              <div className="flex size-14 items-center justify-center rounded-full bg-primary/10">
                <Icon className="size-7 text-primary" />
              </div>
            </CardHeader>

            <CardBody className="flex items-center justify-center text-center text-lg font-semibold">
              {item.label}
            </CardBody>
          </Card>
        );
      })}
    </div>
  );
}
