"use client";

import { Divider } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { DateCountersRow, NumericClock } from "@workspace/ui";
import React from "react";

export function PopulationClock() {
    const { locale, lang } = useI18n();
    const { populationClock } = locale.web.landingPage;

    return (
        <section className="w-full flex flex-col gap-3 bg-white rounded-2xl p-4 dark:bg-gray-8">
            <h2 className="text-xl font-bold text-black-1 dark:text-gray-6">
                {populationClock?.title}
            </h2>

            <NumericClock total={27396711} />
            <Divider className="w-full bg-black-1 h-1" />
            <DateCountersRow lang={lang} date={new Date} />
        </section>
    );
}