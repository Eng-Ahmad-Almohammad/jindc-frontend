import {
    DateCountersProps,
    DateSegmentCounterLabels,
    cn,
    DateSegmentCounter
} from "@workspace/ui";
import { LangKey, type Lang } from "@workspace/i18n";
import React from "react";

const weekdayLabels: Record<Lang, Intl.Locale> = {
    en: new Intl.Locale("en-US"),
    ar: new Intl.Locale("ar-EG"),
};

const monthLabels: Record<Lang, Intl.Locale> = {
    en: new Intl.Locale("en-US"),
    ar: new Intl.Locale("ar-EG"),
};

const getWeekdayName = (date: Date, lang: Lang) => {
    const locale = weekdayLabels[lang] ?? weekdayLabels.en;

    return date.toLocaleDateString(locale?.baseName, {
        weekday: "long",
    });
};

const getMonthName = (date: Date, lang: Lang) => {
    const locale = monthLabels[lang] ?? monthLabels.en;

    return date.toLocaleDateString(locale?.baseName, {
        month: "long",
    });
};

const baseLabels: Record<"day" | "month" | "year", DateSegmentCounterLabels> = {
    day: { en: "Day", ar: "اليوم" },
    month: { en: "Month", ar: "الشهر" },
    year: { en: "Year", ar: "السنة" },
};

function DayCounter({ date, lang, className }: DateCountersProps) {
    const labels: DateSegmentCounterLabels = {
        en: getWeekdayName(date, LangKey.ENGLISH),
        ar: getWeekdayName(date, LangKey.ARABIC),
    };

    return (
        <DateSegmentCounter
            value={date.getDate()}
            label={labels}
            lang={lang}
            className={className}
        />
    );
}

function MonthCounter({ date, lang, className }: DateCountersProps) {
    const labels: DateSegmentCounterLabels = {
        en: getMonthName(date, LangKey.ENGLISH),
        ar: getMonthName(date, LangKey.ARABIC),
    };

    return (
        <DateSegmentCounter
            value={date.getMonth() + 1}
            label={labels}
            lang={lang}
            className={className}
        />
    );
}

function YearCounter({ date, lang, className }: DateCountersProps) {
    return (
        <DateSegmentCounter
            value={date.getFullYear()}
            label={baseLabels.year}
            lang={lang}
            className={className}
        />
    );
}

export function DateCountersRow({ date, lang, className }: DateCountersProps) {
    const direction = lang === "ar" ? "rtl" : "ltr";

    return (
        <div
            className={cn(
                "flex w-full items-center justify-center gap-8",
                className,
            )}
            dir={direction}
        >
            <YearCounter date={date} lang={lang} />
            <MonthCounter date={date} lang={lang} />
            <DayCounter date={date} lang={lang} />
        </div>
    );
}

export { DayCounter, MonthCounter, YearCounter };


