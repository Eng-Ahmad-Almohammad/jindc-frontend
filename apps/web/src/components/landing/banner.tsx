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
        "xl:w-[88vw] w-full relative flex flex-col md:min-h-[60vh] m-auto pt-10  gap-1",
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
