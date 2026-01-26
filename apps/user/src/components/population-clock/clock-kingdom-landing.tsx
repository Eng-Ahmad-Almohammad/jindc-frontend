"use client";
import { useCreateKingdomClock } from "@/hooks/mutations";
import { useGetClockKingdom } from "@/hooks/queries";
import { ClockKingdomSchema, clockKingdomSchema } from "@/schemas";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";

import { CustomInput } from "@workspace/ui";
import React, { useEffect } from "react";
import { Path, SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
// Use input type (strings) since the schema transforms strings to numbers
type ClockKingdomFormData = z.input<ReturnType<typeof clockKingdomSchema>>;
export function ClockLanding() {
  const { locale } = useI18n();
  const { mutateAsync: createKingdomClock } = useCreateKingdomClock();
  const {
    title,
    malePercentage,
    femalePercentage,
    jordanianNumber,
    nonJordanianNumber,
    jordanianGrowthRate,
    nonJordanianGrowthRate,
  } = locale.user.clockManagement.kingdom;
  const { save } = locale.common.global.buttons;
  const { data: clockKingdom } = useGetClockKingdom();
  const clockKingdomData = clockKingdom?.data?.[0];
  const { control, handleSubmit, reset, watch, setValue } =
    useForm<ClockKingdomFormData>({
      mode: "all",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      resolver: zodResolver(clockKingdomSchema({ locale })) as any,
      defaultValues: {
        malePercentage: "",
        femalePercentage: "",
        jordanianNumber: "",
        nonJordanianNumber: "",
        jordanianGrowthRate: "",
        nonJordanianGrowthRate: "",
      },
    });

  // Watch male percentage and auto-update female percentage
  const malePercentageValue = watch("malePercentage");
  const femalePercentageValue = watch("femalePercentage");
  const fixed = (num: number, decimals = 2) => Number(num.toFixed(decimals));
  useEffect(() => {
    if (malePercentageValue !== undefined && malePercentageValue !== "") {
      const maleNum = Number(malePercentageValue);

      if (!isNaN(maleNum) && maleNum >= 0 && maleNum <= 1) {
        const femaleValue = fixed(1 - maleNum, 2).toString();
        setValue("femalePercentage", femaleValue, { shouldValidate: true });
      }
    }
  }, [malePercentageValue, setValue]);

  useEffect(() => {
    if (femalePercentageValue !== undefined && femalePercentageValue !== "") {
      const femaleNum = Number(femalePercentageValue);

      if (!isNaN(femaleNum) && femaleNum >= 0 && femaleNum <= 1) {
        const maleValue = fixed(1 - femaleNum, 2).toString();
        setValue("malePercentage", maleValue, { shouldValidate: true });
      }
    }
  }, [femalePercentageValue, setValue]);
  // Populate form when data is loaded
  useEffect(() => {
    if (clockKingdomData) {
      reset({
        malePercentage:
          clockKingdomData.male_population_percentage?.toString() || "",
        femalePercentage:
          clockKingdomData.male_population_percentage !== undefined
            ? (1 - clockKingdomData.male_population_percentage).toString()
            : "",
        jordanianNumber:
          clockKingdomData.number_of_jordanian_population_in_end_of_year?.toString() ||
          "",
        nonJordanianNumber:
          clockKingdomData.number_of_non_jordanian_population_in_end_of_year?.toString() ||
          "",
        jordanianGrowthRate:
          clockKingdomData.growth_rate_of_jordanian_population?.toString() ||
          "",
        nonJordanianGrowthRate:
          clockKingdomData.growth_rate_of_non_jordanian_population?.toString() ||
          "",
      });
    }
  }, [clockKingdomData, reset]);

  // Watch male percentage and auto-update female percentage
 
  // Populate form when data is loaded
  useEffect(() => {
    if (clockKingdomData) {
      reset({
        malePercentage: clockKingdomData.male_population_percentage?.toString() || "",
        femalePercentage: clockKingdomData.male_population_percentage !== undefined 
          ? (1 - clockKingdomData.male_population_percentage).toString() 
          : "",
        jordanianNumber: clockKingdomData.number_of_jordanian_population_in_end_of_year?.toString() || "",
        nonJordanianNumber: clockKingdomData.number_of_non_jordanian_population_in_end_of_year?.toString() || "",
        jordanianGrowthRate: clockKingdomData.growth_rate_of_jordanian_population?.toString() || "",
        nonJordanianGrowthRate: clockKingdomData.growth_rate_of_non_jordanian_population?.toString() || "",
      });
    }
  }, [clockKingdomData, reset]);

  const inputsData: {
    label: string;
    name: keyof ClockKingdomFormData;
    placeholder: string;
  }[] = [
    {
      label: jordanianNumber,
      name: "jordanianNumber",
      placeholder: jordanianNumber,
    },
    {
      label: nonJordanianNumber,
      name: "nonJordanianNumber",
      placeholder: nonJordanianNumber,
    },
    {
      label: jordanianGrowthRate,
      name: "jordanianGrowthRate",
      placeholder: jordanianGrowthRate,
    },
    {
      label: nonJordanianGrowthRate,
      name: "nonJordanianGrowthRate",
      placeholder: nonJordanianGrowthRate,
    },
    {
      label: malePercentage,
      name: "malePercentage",
      placeholder: malePercentage,
    },
    {
      label: femalePercentage,
      name: "femalePercentage",
      placeholder: femalePercentage,
    },
  ];
  const onSubmit: SubmitHandler<ClockKingdomFormData> = async (data) => {
    // Transform form data to match API structure
    const apiData = {
      male_population_percentage: data.malePercentage,
      female_population_percentage: data.femalePercentage,
      number_of_jordanian_population_in_end_of_year: data.jordanianNumber,
      number_of_non_jordanian_population_in_end_of_year:
        data.nonJordanianNumber,
      growth_rate_of_jordanian_population: data.jordanianGrowthRate,
      growth_rate_of_non_jordanian_population: data.nonJordanianGrowthRate,
    };

    const response = await createKingdomClock({
      data: apiData as unknown as Partial<ClockKingdomSchema>,
    });
    if (response.success) {
      addToast({
        title: response.message,
        color: "success",
      });
    } else {
      addToast({
        title: response.message,
        color: "danger",
      });
    }
  };

  return (
    <div className="p-5 m-5 gap-4 bg-white dark:bg-gray-8 rounded-lg">
      <h1 className="text-2xl font-bold text-black-1 dark:text-gray-6 h-20">
        {title}
      </h1>
      <section>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {inputsData.map((input) => (
            <CustomInput
              key={input.name}
              control={control}
              name={input.name as Path<ClockKingdomFormData>}
              label={input.label}
              placeholder={input.placeholder}
              isRequired
            />
          ))}
          <div className="col-span-full flex justify-end">
            <Button className="my-5" type="submit" color="primary">
              {save}
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
