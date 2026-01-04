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
      <div
        className={cn(
          "w-5xl mx-auto flex flex-col gap-6 items-center px-4",
          "md:px-0 md:flex-row md:gap-3 text-blue",
        )}
      >
        {SelectedIcon ? (
          <SelectedIcon className="size-30 row-span-2 text-green-2" />
        ) : image ? (
          <Image src={image} alt={title} width={100} height={100} />
        ) : null}

        <div className="w-full font-normal ">
          <h1 className={cn("text-2xl font-bold pb-2", titleClass)}>{title}</h1>
          <p className={cn("text-xl", descriptionClass)}>{description}</p>
        </div>

        <SearchInput placeholder={placeholder} className="w-full  md:w-[70%]" />
      </div>

      {children}
      <HeroTabs />
    </section>
  );
}
