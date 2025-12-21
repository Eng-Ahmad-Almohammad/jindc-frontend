import { SearchInput } from "@/components";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import Image from "next/image";
import React from "react";

export function Banner({
  title,
  description,
  backgroundImage,
  image,
  children,
  className,
}: React.PropsWithChildren<{
  title: string;
  description: string;
  backgroundImage: string;
  image: string;
  children?: React.ReactNode;
  className?: string;
}>) {
  const { locale } = useI18n();
  const { placeholder } = locale.common.global.search;
  const list = [
    "all",
    "econom",
    "organic",
    "local",
    "fair-trade",
    "sustainable",
    "vegan",
    "cruelty-free",
    "gluten-free",
    "non-GMO",
  ];

  return (
    <section
      className={cn(
        "w-full relative flex flex-col min-h-[60vh] justify-between gap-1 pt-10 px-3",
        "md:min-h-60 md:gap-0",
        className,
      )}
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",

        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className={cn(
          "max-w-5xl mx-auto flex flex-col gap-6 items-center px-4",
          "md:px-0 md:flex-row md:gap-3",
        )}
      >
        <Image src={image} alt={title} width={100} height={100} />

        <div className="w-full font-normal px-5">
          <h1 className="text-medium md:text-2xl font-bold text-white">
            {title}
          </h1>

          <p className="text-sm md:text-xl text-gray-9">{description}</p>
        </div>

        <SearchInput
          filterOptions={list.map((item) => ({ value: item, label: item }))}
          placeholder={placeholder}
          className="w-full md:w-[70%]"
        />
      </div>
      {children}
    </section>
  );
}
