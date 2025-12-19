"use client"

import {
    DateCountersProps,
    cn,
    DateSegmentCounter
} from "@workspace/ui";
import { Lang, getLocales } from "@workspace/i18n";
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

    return date.toLocaleDateString(locale?.baseName ?? (lang === "ar" ? "ar-EG" : "en-US"), {
        weekday: "long",
    });
};

const getMonthName = (date: Date, lang: Lang) => {
    const locale = monthLabels[lang] ?? monthLabels.en;

    return date.toLocaleDateString(locale?.baseName ?? (lang === "ar" ? "ar-EG" : "en-US"), {
        month: "long",
    });
};

// Convert number to Arabic-Indic numerals
const toArabicNumerals = (num: number): string => {
    const arabicNumerals = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

    return num.toString().replace(/\d/g, (digit) => {
        const index = parseInt(digit, 10);
        return arabicNumerals[index] ?? digit;
    });
};

function DayCounter({ currentDate, lang, className, onIncrement, onDecrement }: Omit<DateCountersProps, "setCurrentDate"> & { onIncrement?: () => void; onDecrement?: () => void }) {
    const locale = getLocales(lang)
    const weekdayName = getWeekdayName(currentDate, lang);
    const dayNumber = currentDate.getDate();
    const dayNumberDisplay = lang === "ar" ? toArabicNumerals(dayNumber) : dayNumber.toString();
    const dayValue = `${weekdayName} ${dayNumberDisplay}`;

    return (
        <DateSegmentCounter
            value={dayValue}
            label={locale?.common?.global?.dates?.day}
            lang={lang}
            className={className}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
        />
    );
}

function MonthCounter({ currentDate, lang, className, onIncrement, onDecrement }: Omit<DateCountersProps, "setCurrentDate"> & { onIncrement?: () => void; onDecrement?: () => void }) {
    const locale = getLocales(lang)
    const monthName = getMonthName(currentDate, lang);

    return (
        <DateSegmentCounter
            value={monthName}
            label={locale?.common?.global?.dates?.month}
            lang={lang}
            className={className}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
        />
    );
}

function YearCounter({ currentDate, lang, className, onIncrement, onDecrement }: Omit<DateCountersProps, "setCurrentDate"> & { onIncrement?: () => void; onDecrement?: () => void }) {
    const locale = getLocales(lang)

    return (
        <DateSegmentCounter
            value={currentDate.getFullYear()}
            label={locale?.common?.global?.dates?.year}
            lang={lang}
            className={className}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
        />
    );
}

export function DateController({ currentDate, setCurrentDate, lang, className, onDateChange }: DateCountersProps) {
    const direction = lang === "ar" ? "rtl" : "ltr";

    const updateDate = (newDate: Date) => {
        setCurrentDate(newDate);
        onDateChange?.(newDate);
    };

    const incrementDay = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(newDate.getDate() + 1);
        updateDate(newDate);
    };

    const decrementDay = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(newDate.getDate() - 1);
        updateDate(newDate);
    };

    const incrementMonth = () => {
        const newDate = new Date(currentDate);
        newDate.setMonth(newDate.getMonth() + 1);
        updateDate(newDate);
    };

    const decrementMonth = () => {
        const newDate = new Date(currentDate);
        newDate.setMonth(newDate.getMonth() - 1);
        updateDate(newDate);
    };

    const incrementYear = () => {
        const newDate = new Date(currentDate);
        newDate.setFullYear(newDate.getFullYear() + 1);
        updateDate(newDate);
    };

    const decrementYear = () => {
        const newDate = new Date(currentDate);
        newDate.setFullYear(newDate.getFullYear() - 1);
        updateDate(newDate);
    };

    return (
        <div
            className={cn(
                "flex w-full items-center justify-center gap-8",
                className,
            )}
            dir={direction}
        >
            <DayCounter
                currentDate={currentDate}
                lang={lang}
                onIncrement={incrementDay}
                onDecrement={decrementDay}
            />
            <MonthCounter
                currentDate={currentDate}
                lang={lang}
                onIncrement={incrementMonth}
                onDecrement={decrementMonth}
            />
            <YearCounter
                currentDate={currentDate}
                lang={lang}
                onIncrement={incrementYear}
                onDecrement={decrementYear}
            />
        </div>
    );
}

export { DayCounter, MonthCounter, YearCounter };


