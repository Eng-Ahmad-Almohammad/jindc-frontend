"use client";

import { Divider } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { DateController, NumericClock } from "@workspace/ui";
import React, { useState } from "react";
import { GenderChart } from "@/components";
import { useGenderChartHelper } from "@/hooks";

export function PopulationClock() {
    const { locale, lang } = useI18n();
    const { populationClock } = locale.web.landingPage;
    const [selectedDate, setSelectedDate] = useState(new Date());
    const { chartData } = useGenderChartHelper({ selectedDate })

    return (
        <section className="w-full flex flex-col gap-5 bg-white rounded-2xl px-4 py-7 justify-between dark:bg-gray-8">
            <h2 className="text-xl font-bold text-black-1 dark:text-gray-6">
                {populationClock?.title}
            </h2>

            <NumericClock total={27396711} />
            <GenderChart data={chartData} className="w-11/12" />

            <Divider />

            <DateController
                lang={lang}
                currentDate={selectedDate}
                setCurrentDate={setSelectedDate}
                className="justify-around px-5 mt-5" />
        </section>
    );
}