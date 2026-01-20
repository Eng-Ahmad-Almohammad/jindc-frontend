'use client';
import React from "react";
import { Button } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Path, SubmitHandler, useForm } from "react-hook-form";
import { clockKingdomSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { CustomInput } from "@workspace/ui";
import { z } from "zod";

// Use input type (strings) since the schema transforms strings to numbers
type ClockKingdomFormData = z.input<ReturnType<typeof clockKingdomSchema>>;

export function ClockLanding() {
  const { locale } = useI18n();
  const {
    title,
    malePercentage,
    femalePercentage,
    jordanianNumber,
    nonJordanianNumber,
    jordanianGrowthRate,
    nonJordanianGrowthRate,
  } = locale.user.clockManagement.kingdom;

  const { control, handleSubmit } = useForm<ClockKingdomFormData>({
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
  const onSubmit: SubmitHandler<ClockKingdomFormData> = (data) => {
    // The schema will transform strings to numbers automatically
    // const transformedData = clockKingdomSchema({ locale }).parse(data);
    console.log(data);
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
              Submit
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}