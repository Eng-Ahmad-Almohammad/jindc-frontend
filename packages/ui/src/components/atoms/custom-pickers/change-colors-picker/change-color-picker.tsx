"use client";

import {
  Select,
  SelectItem,
  SelectedItems,
  SharedSelection,
} from "@heroui/react";
import { ColorPickersPresets } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import React, { useCallback, useMemo } from "react";
import { UseFormSetValue } from "react-hook-form";

const ColorsItem = ({
  firstLabel,
  firstValue,
  secondLabel,
  secondValue,
}: {
  firstLabel: string;
  firstValue?: string;
  secondLabel: string;
  secondValue?: string;
}) => {
  return (
    <div className="w-full flex items-center gap-2 overflow-visible">
      <p className="min-w-20">{firstLabel}</p>
      <div
        className="size-3 rounded-full border border-divider"
        style={{ backgroundColor: firstValue }}
      />

      <p>{"-"}</p>

      <p className="min-w-20">{secondLabel}</p>
      <div
        className="size-3 rounded-full border border-divider"
        style={{ backgroundColor: secondValue }}
      />
    </div>
  );
};

export function ChangeColorPicker({
  positiveChangeColor,
  negativeChangeColor,
  setValue,
}: {
  positiveChangeColor: string;
  negativeChangeColor: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setValue: UseFormSetValue<any>;
}) {
  const { locale } = useI18n();

  const { addNewKPI } = locale.user.kpis;

  const changeDirectionSelectedKey = useMemo(() => {
    if (
      positiveChangeColor === ColorPickersPresets[0] &&
      negativeChangeColor === ColorPickersPresets[1]
    ) {
      return "positive-first";
    }

    if (
      positiveChangeColor === ColorPickersPresets[1] &&
      negativeChangeColor === ColorPickersPresets[0]
    ) {
      return "positive-second";
    }

    return undefined;
  }, [positiveChangeColor, negativeChangeColor]);

  const choices = useMemo(
    () => [
      {
        id: "positive-first",
        firstLabel: addNewKPI.coloredChange.positiveChange,
        secondLabel: addNewKPI.coloredChange.negativeChange,
        firstValue: ColorPickersPresets[0],
        secondValue: ColorPickersPresets[1],
      },
      {
        id: "positive-second",
        firstLabel: addNewKPI.coloredChange.negativeChange,
        secondLabel: addNewKPI.coloredChange.positiveChange,
        firstValue: ColorPickersPresets[0],
        secondValue: ColorPickersPresets[1],
      },
    ],
    [addNewKPI],
  );

  const onSelectionChange = useCallback(
    (keys: SharedSelection) => {
      const selectedKey =
        keys === "all" ? undefined : Array.from(keys)[0]?.toString();

      if (selectedKey === "positive-first") {
        setValue("positive_change_color", ColorPickersPresets[0] ?? "", {
          shouldDirty: true,
          shouldTouch: true,
        });
        setValue("negative_change_color", ColorPickersPresets[1] ?? "", {
          shouldDirty: true,
          shouldTouch: true,
        });
      }

      if (selectedKey === "positive-second") {
        setValue("positive_change_color", ColorPickersPresets[1] ?? "", {
          shouldDirty: true,
          shouldTouch: true,
        });
        setValue("negative_change_color", ColorPickersPresets[0] ?? "", {
          shouldDirty: true,
          shouldTouch: true,
        });
      }
    },
    [setValue],
  );

  const renderValue = useCallback(
    (items: SelectedItems<{ key: string }>) => {
      const selectedItem = items.find(
        (item) => item.key === changeDirectionSelectedKey,
      );

      const firstValue = ColorPickersPresets[0];
      const secondValue = ColorPickersPresets[1];

      const firstLabel =
        selectedItem?.key === "positive-first"
          ? addNewKPI.coloredChange.positiveChange
          : addNewKPI.coloredChange.negativeChange;

      const secondLabel =
        selectedItem?.key === "positive-first"
          ? addNewKPI.coloredChange.negativeChange
          : addNewKPI.coloredChange.positiveChange;

      return (
        <ColorsItem
          firstLabel={firstLabel}
          firstValue={firstValue}
          secondLabel={secondLabel}
          secondValue={secondValue}
        />
      );
    },
    [addNewKPI, changeDirectionSelectedKey],
  );

  return (
    <Select
      variant="bordered"
      labelPlacement="outside"
      className="md:col-span-3"
      classNames={{
        label: "font-bold text-sm",
        base: "w-full",
        trigger: "w-full",
        listbox: "w-full",
        value: "w-full !text-overflow-visible !max-w-full !overflow-visible",
      }}
      label={addNewKPI.selectChangeColor}
      selectedKeys={
        changeDirectionSelectedKey ? [changeDirectionSelectedKey] : []
      }
      onSelectionChange={onSelectionChange}
      renderValue={renderValue}
    >
      {choices?.map((item) => (
        <SelectItem key={item.id} textValue={item.firstLabel}>
          <ColorsItem
            firstLabel={item.firstLabel}
            firstValue={item.firstValue}
            secondLabel={item.secondLabel}
            secondValue={item.secondValue}
          />
        </SelectItem>
      ))}
    </Select>
  );
}
