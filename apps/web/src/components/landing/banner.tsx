import { SearchInput } from "@/components";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import * as LucideIcons from "lucide-react";
import Image from "next/image";
import React from "react";

export function Banner({
  title,
  description,
  icon,
  image,
  children,
  className,
  titleClass,
  descriptionClass,
}: React.PropsWithChildren<{
  title: string;
  description: string;
  image?: string;
  icon?: string;
  children?: React.ReactNode;
  className?: string;
  titleClass?: string;
  descriptionClass?: string;
}>) {
  const { locale } = useI18n();
  const { placeholder } = locale.common.global.search;

  const SelectedIcon = icon
    ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ((LucideIcons as any)[toComponentName(icon)] as
        | React.ComponentType<{ className?: string }>
        | undefined)
    : null;

  function toComponentName(iconKey: string): string {
    return iconKey
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join("");
  }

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
          <Image src={image} alt={title} width={150} height={150} />
        ) : null}

        <div className="w-full font-normal ">
          <h1 className={cn("text-2xl font-bold pb-2", titleClass)}>{title}</h1>
          <p className={cn("text-xl", descriptionClass)}>{description}</p>
        </div>

        <SearchInput placeholder={placeholder} className="w-full  md:w-[70%]" />
      </div>

      {children}
    </section>
  );
}
