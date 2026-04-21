"use client";

import { Spinner } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AvailablePlacementObject } from "@workspace/types";
import {
  PlacementCard,
  PlacementPickerProps,
  PlacementType,
  PaginationComponent,
  cn,
} from "@workspace/ui";
import React, { useEffect, useMemo, useState } from "react";
import { Controller, FieldValues, useController } from "react-hook-form";

const PLACEMENT_GROUP_ORDER = [
  "main",
  "governorates",
  "topics",
  "sections",
] as const;

function orderPlacementKeys(a: string, b: string) {
  const indexA = (PLACEMENT_GROUP_ORDER as readonly string[]).indexOf(a);
  const indexB = (PLACEMENT_GROUP_ORDER as readonly string[]).indexOf(b);
  const ia = indexA === -1 ? 100 : indexA;
  const ib = indexB === -1 ? 100 : indexB;
  return ia - ib;
}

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

  const placementEntries = useMemo(
    () =>
      Object.entries(data?.data || {}).sort((a, b) =>
        orderPlacementKeys(a[0], b[0]),
      ),
    [data?.data],
  );

  const flatPlacements = useMemo(() => {
    const out: { placementType: string; object: AvailablePlacementObject }[] =
      [];
    for (const [placementType, placementObjects] of placementEntries) {
      if (!Array.isArray(placementObjects)) continue;
      for (const object of placementObjects) {
        out.push({ placementType, object });
      }
    }
    return out;
  }, [placementEntries]);

  const pageSize = paginationLimit.kpis;
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [data?.data]);

  const totalRecords = flatPlacements.length;

  const groupedPageSlice = useMemo(() => {
    const slice = flatPlacements.slice(
      (page - 1) * pageSize,
      page * pageSize,
    );
    const groups: {
      placementType: string;
      objects: AvailablePlacementObject[];
    }[] = [];
    for (const item of slice) {
      const last = groups[groups.length - 1];
      if (last?.placementType === item.placementType) {
        last.objects.push(item.object);
      } else {
        groups.push({
          placementType: item.placementType,
          objects: [item.object],
        });
      }
    }
    return groups;
  }, [flatPlacements, page, pageSize]);

  const {
    field: { onChange: fieldOnChange, value: fieldValue },
  } = useController({
    name,
    control,
  });

  useEffect(() => {
    if (
      !isPending &&
      placementEntries?.length > 0 &&
      defaultValue &&
      fieldValue?.length === 0
    )
      fieldOnChange(defaultValue);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPending, defaultValue, placementEntries, fieldValue]);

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

            {placementEntries?.length === 0 && <p>{empty.datasets}</p>}

            {groupedPageSlice.map((group) => (
              <section
                key={group.placementType}
                className="flex flex-col gap-2"
              >
                <h3 className="text-sm font-medium">
                  {
                    placementsText[
                      group.placementType as keyof typeof placementsText
                    ]
                  }
                </h3>

                <menu className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
                  {group.objects.map((object) => {
                    const isSelected = fieldValue?.some(
                      (value: { id: string; place: string }) =>
                        value?.id === object?.id,
                    );

                    return (
                      <PlacementCard
                        key={object?.id}
                        place={object}
                        fieldValue={fieldValue}
                        placementType={group.placementType as PlacementType}
                        fieldOnChange={fieldOnChange}
                        onChange={onChange}
                        isSelected={isSelected}
                        isMultiple={isMultiple}
                      />
                    );
                  })}
                </menu>
              </section>
            ))}

            <PaginationComponent
              totalRecords={totalRecords}
              page={page}
              pageSize={pageSize}
              setPage={setPage}
            />
          </div>
        );
      }}
    />
  );
}
