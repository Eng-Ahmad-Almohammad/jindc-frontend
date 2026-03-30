"use client";

import { isAuthorized } from "@/auth";
import { useGovernorateContext } from "@/components";
import { useUpdateGovernorate } from "@/hooks";
import { GovernorateClockSchema, governorateClockSchema } from "@/schemas";
import { useAuthStore } from "@/stores";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import {
  CustomInput,
  FeatureBlockedMessage,
  UnauthorizedAlert,
} from "@workspace/ui";
import { isUpdateSubmitDisabled } from "@workspace/utils";
import React, { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";

export function GovClockForm() {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const governorate = useGovernorateContext();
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

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isValid },
  } = useForm({
    mode: "all",
    resolver: zodResolver(governorateClockSchema({ locale })),
    defaultValues: {
      number_of_population_in_end_of_year: "",
      growth_rate_of_population: "",
    },
  });

  useEffect(() => {
    if (!governorate) return;
    reset({
      number_of_population_in_end_of_year:
        governorate.number_of_population_in_end_of_year?.toString() ?? "",
      growth_rate_of_population:
        governorate.growth_rate_of_population?.toString() ?? "",
    });
  }, [governorate, reset]);

  const onSubmit = async (data: GovernorateClockSchema) => {
    const response = await updateGovernorate({
      govId: governorate?.id ?? "",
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

  const saveDisabled = isUpdateSubmitDisabled({
    isEditMode: true,
    hasUnsavedChanges: isDirty,
    isValid,
    isPending,
  });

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
          isDisabled={saveDisabled}
          className="ms-auto col-span-full"
        >
          {buttons.save}
        </Button>
      )}
    </form>
  );
}
