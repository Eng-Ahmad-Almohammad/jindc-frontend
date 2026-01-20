import { Divider } from "@heroui/react";
import React from "react";
export function SectionTitle({ title, description }: { title: string, description?: string }) {
    return (
        <>
        <div className="space-y-1">
        <h4 className="text-medium font-medium">{title}</h4>
        <p className="text-small text-default-400">{description}</p>
            </div>
              <Divider className="my-4" />
</>
    );
}