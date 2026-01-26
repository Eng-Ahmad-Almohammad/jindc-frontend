"use client";

import { useUpdateGovernorate } from "@/hooks";
import { GovernorateClockSchema, governorateClockSchema } from "@/schemas";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { Governorate } from "@workspace/types";
import { CustomInput } from "@workspace/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function GovernorateClockForm({
  govId,
  governorate,
}: {
  govId: string;
  governorate?: Governorate | null;
}) {
  const { locale } = useI18n();
  const { mutateAsync: updateGovernorate, isPending } = useUpdateGovernorate();

  const { clock } = locale.user.govs;
  const { buttons } = locale.common.global;

  const { control, handleSubmit, setValue, formState } =
    useForm<GovernorateClockSchema>({
      mode: "all",
      resolver: zodResolver(governorateClockSchema()),
      defaultValues: {
        number_of_population_in_end_of_year: undefined,
        growth_rate_of_population: undefined,
      },
    });

  useEffect(() => {
    if (governorate) {
      const data = governorate;
      Object.entries(data).forEach(([key, value]) => {
        if (
          value !== undefined &&
          (key === "number_of_population_in_end_of_year" ||
            key === "growth_rate_of_population")
        ) {
          setValue(
            key as keyof GovernorateClockSchema,
            value?.toString() || "",
          );
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [governorate]);

  const onSubmit = async (data: GovernorateClockSchema) => {
    const response = await updateGovernorate({
      govId,
      data,
    });

    if (response?.success) {
      addToast({
        title: response?.message,
        color: "success",
      });
    } else {
      addToast({
        title: response?.message,
        color: "danger",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid md:grid-cols-2 gap-6"
    >
      <CustomInput<GovernorateClockSchema>
        control={control}
        name="number_of_population_in_end_of_year"
        label={clock.form.numberOfPopulation}
      />

      <CustomInput<GovernorateClockSchema>
        control={control}
        name="growth_rate_of_population"
        label={clock.form.growthRate}
      />

      <Button
        type="submit"
        color="primary"
        size="sm"
        isLoading={isPending}
        isDisabled={isPending || !formState.isValid}
        className="ms-auto col-span-full"
      >
        {buttons.save}
      </Button>
    </form>
  );
}
