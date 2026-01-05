import { HeroTabs } from "@/components";
import { cn } from "@workspace/ui";
import React from "react";

export function Banner({
  children,
  className,
}: React.PropsWithChildren<{
  children?: React.ReactNode;
  className?: string;
}>) {
  return (
    <section
      data-slot="hero-banner"
      className={cn(
        "w-full relative flex flex-col min-h-[60vh] justify-between gap-1 pt-10 px-3",
        "md:min-h-60 md:gap-0",
        className,
      )}
      style={{
        backgroundImage: `url(/images/landing-page-hero.png)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {children}
      <HeroTabs />
    </section>
  );
}
