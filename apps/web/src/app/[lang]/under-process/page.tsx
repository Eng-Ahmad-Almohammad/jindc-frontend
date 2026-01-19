"use client";
import { LandingHero } from "@/components";
import { Button } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Wrench } from "lucide-react";

export default function Page() {
  const { locale } = useI18n();
  const { title, soon, backHome } = locale.common.global.underProcess;
  const { push } = useCustomRouter();
  return (
    <div>
      <LandingHero />
      <div
        style={{ boxShadow: "0 0 10px 0 rgba(0, 0, 0, 0.1)" }}
        className="flex flex-col items-center  justify-center w-full h-[50%] p-20 gap-6 bg-white max-w-7xl mx-auto rounded-xl my-10 dark:bg-dark-gray transition-colors duration-300"
      >
        <div className="p-4 rounded-full border-2 border-green-1 dark:bg-background dark:border dark:border-border-primary">
          <Wrench className="w-10 h-10 text-green-1 dark:text-green-1" />
        </div>
        <h1 className="text-2xl font-medium text-green-1 dark:text-green-1">
          {title}
        </h1>
        <p className="text-md text-gray-8 dark:text-neutral-white/70">{soon}</p>
        <Button
          onPress={() => push({ href: WebRoutes.HOME_PAGE })}
          className="mt-4 bg-orange-1 text-white hover:bg-brand-blue/70 hover:text-white dark:bg-brand-blue dark:text-white dark:hover:bg-brand-blue/70 dark:hover:text-white"
        >
          {backHome}
        </Button>
      </div>
    </div>
  );
}
