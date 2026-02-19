"use client";

import { isAuthorized } from "@/auth";
import { useUpdateGovernorate } from "@/hooks";
import { GovernorateClockSchema, governorateClockSchema } from "@/schemas";
import { useAuthStore } from "@/stores";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { Governorate } from "@workspace/types";
import {
  CustomInput,
  FeatureBlockedMessage,
  UnauthorizedAlert,
} from "@workspace/ui";
import React, { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";

export function GovClockForm({
  govId,
  governorate,
}: {
  govId: string;
  governorate?: Governorate | null;
}) {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const { mutateAsync: updateGovernorate, isPending } = useUpdateGovernorate();

  const { canRead, canWrite } = useMemo(
    () => ({
      canRead: isAuthorized({
        permissions: [
          "config.populationglobalvariables.read_populationglobalvariables",
        ],
        permissionsMatrix,
      }),
      canWrite: isAuthorized({
        permissions: [
          "config.populationglobalvariables.write_populationglobalvariables",
        ],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  const { clock } = locale.user.govs;
  const { buttons } = locale.common.global;

  const { control, handleSubmit, setValue, formState } = useForm({
    mode: "all",
    resolver: zodResolver(governorateClockSchema({ locale })),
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

  if (!canRead && !canWrite) return <UnauthorizedAlert />;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid md:grid-cols-2 gap-6"
    >
      <CustomInput<GovernorateClockSchema>
        control={control}
        name="number_of_population_in_end_of_year"
        label={clock.form.numberOfPopulation}
        isReadOnly={!canWrite}
        isDisabled={!canWrite}
      />

      <CustomInput<GovernorateClockSchema>
        control={control}
        name="growth_rate_of_population"
        label={clock.form.growthRate}
        isReadOnly={!canWrite}
        isDisabled={!canWrite}
      />

      {!canWrite && (
        <FeatureBlockedMessage
          className="col-span-full"
          feature={clock.form.editGovClock}
        />
      )}

      {canWrite && (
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
      )}
    </form>
  );
}
