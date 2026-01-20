import React from "react";
import { ClockHero } from "@/components";
export default function ClockLayout({ children }: { children: React.ReactNode }) {
            return (<>
        <ClockHero />
        {children}
    </>);
}