"use client";

import { Spinner } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import {
  PlacementCard,
  PlacementPickerProps,
  PlacementType,
  cn,
} from "@workspace/ui";
import React, { useEffect } from "react";
import { Controller, FieldValues, useController } from "react-hook-form";

export function PlacementPicker<T extends FieldValues>({
  control,
  name,
  label,
  className = "",
  onChange,
  defaultValue,
  isPending,
  data,
  isMultiple = true,
}: PlacementPickerProps<T>) {
  const { locale } = useI18n();

  const { empty } = locale.common.global;
  const { placements: placementsText } = locale.user.kpis.addNewKPI;

  const placements = Object.entries(data?.data || {});

  const {
    field: { onChange: fieldOnChange, value: fieldValue },
  } = useController({
    name,
    control,
  });

  useEffect(() => {
    if (
      !isPending &&
      placements?.length > 0 &&
      defaultValue &&
      fieldValue?.length === 0
    )
      fieldOnChange(defaultValue);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPending, defaultValue, placements, fieldValue]);

  if (isPending) {
    return <Spinner color="primary" size="lg" />;
  }

  return (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue}
      render={({ field: { onChange: fieldOnChange, value: fieldValue } }) => {
        return (
          <div className={cn("flex flex-col gap-4 w-full", className)}>
            <label htmlFor={name} className="text-lg font-bold">
              {label}
            </label>

            {placements?.length === 0 && <p>{empty.datasets}</p>}

            {placements?.map(([placementType, placementObjects]) => {
              return (
                <section key={placementType} className="flex flex-col gap-2">
                  <h3 className="text-sm font-medium">
                    {
                      placementsText[
                        placementType as keyof typeof placementsText
                      ]
                    }
                  </h3>

                  <menu className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
                    {placementObjects.map((object) => {
                      const isSelected = fieldValue?.some(
                        (value: { id: string; place: string }) =>
                          value?.id === object?.id,
                      );

                      return (
                        <PlacementCard
                          key={object?.id}
                          place={object}
                          fieldValue={fieldValue}
                          placementType={placementType as PlacementType}
                          fieldOnChange={fieldOnChange}
                          onChange={onChange}
                          isSelected={isSelected}
                          isMultiple={isMultiple}
                        />
                      );
                    })}
                  </menu>
                </section>
              );
            })}
          </div>
        );
      }}
    />
  );
}
