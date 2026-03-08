"use client";

import { useGetCurrentCitizenProfile } from "@/hooks";
import { useUpdateCurrentCitizenPhone } from "@/hooks";
import { ProfileDetailsSchema, profileDetailsSchema } from "@/schemas";
import { Button, Skeleton, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { SelectOption } from "@workspace/types";
import { CustomDropdown, CustomInput } from "@workspace/ui";
import { IdCard } from "lucide-react";
import React, { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import {
  getCountries,
  getCountryCallingCode,
} from "react-phone-number-input/input";

export function ProfileDetails() {
  const { locale } = useI18n();
  const { personalInfo } = locale.web.profile;
  const { buttons } = locale.common.global;

  const { data: profileResponse, isLoading: isProfileLoading } =
    useGetCurrentCitizenProfile();
  const profile = profileResponse?.data;

  // Build country options with unique id (isoCode) to avoid duplicate keys; label shows iso + calling code
  const countries: SelectOption[] = useMemo(
    () =>
      getCountries()?.map((isoCode) => {
        const callingCode = getCountryCallingCode(isoCode);
        return {
          id: isoCode,
          label: `${isoCode} (+${callingCode})`,
        };
      }) ?? [],
    [],
  );

  const initialValues = useMemo<ProfileDetailsSchema>(() => {
    const fullName = profile?.full_name ?? "";
    const email = profile?.email ?? "";
    const rawPhone = profile?.phone_number ?? "";

    let countryCode = "JO";
    let phoneNumber = "";

    if (rawPhone) {
      const countriesList = getCountries();
      for (const iso of countriesList ?? []) {
        const prefix = `+${getCountryCallingCode(iso)}`;
        if (rawPhone.startsWith(prefix)) {
          countryCode = iso;
          phoneNumber = rawPhone.slice(prefix.length);
          break;
        }
      }
      if (!phoneNumber && rawPhone) {
        phoneNumber = rawPhone.replace(/^\+/, "");
      }
    }

    const accountType = personalInfo?.accountTypeVisitor;

    return {
      accountType,
      countryCode,
      email,
      fullName,
      phoneNumber,
    };
  }, [profile, personalInfo]);

  const { control, handleSubmit, reset } = useForm<ProfileDetailsSchema>({
    mode: "all",
    resolver: zodResolver(profileDetailsSchema({ locale })),
    defaultValues: initialValues,
  });

  const { mutateAsync: updatePhone, isPending } =
    useUpdateCurrentCitizenPhone();

  useEffect(() => {
    if (profile) {
      reset(initialValues);
    }
  }, [profile, initialValues, reset]);

  const onSubmit = async (data: ProfileDetailsSchema) => {
    const callingCode = getCountryCallingCode(
      data.countryCode as Parameters<typeof getCountryCallingCode>[0],
    );
    const fullPhone = `+${callingCode}${data.phoneNumber}`;
    const response = await updatePhone({ phone_number: fullPhone });

    addToast({
      title: response?.message ?? (response?.success ? "Saved." : "Something went wrong."),
      color: response?.success ? "success" : "danger",
    });
  };

  if (isProfileLoading) {
    return (
      <div className="flex w-full flex-col gap-6 rounded-large bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-5 rounded" />
          <Skeleton className="h-6 w-40 rounded" />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-2">
              <Skeleton className="h-4 w-24 rounded" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          ))}
        </div>

        <div className="mt-2 flex justify-end gap-3">
          <Skeleton className="h-10 w-20 rounded-lg" />
          <Skeleton className="h-10 w-16 rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full flex-col gap-6 rounded-large bg-white p-6 shadow-sm"
      >
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <IdCard size={20} />
          <span>{personalInfo.title}</span>
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <CustomInput<ProfileDetailsSchema>
            control={control}
            name="fullName"
            label={personalInfo.fullName}
            isRequired={false}
            isReadOnly
            classNames={{ inputWrapper: "bg-white" }}
          />

          <CustomInput<ProfileDetailsSchema>
            control={control}
            name="email"
            label={personalInfo.email}
            isRequired={false}
            isReadOnly
            classNames={{ inputWrapper: "bg-white" }}
          />

          <CustomDropdown<ProfileDetailsSchema>
            control={control}
            name="countryCode"
            label={personalInfo.countryCode}
            options={countries}
            classNames={{ trigger: "bg-white rounded-lg" }}
          />

          <CustomInput<ProfileDetailsSchema>
            control={control}
            name="phoneNumber"
            label={personalInfo.phoneNumber}
            classNames={{ inputWrapper: "bg-white" }}
          />

          <CustomInput<ProfileDetailsSchema>
            control={control}
            name="accountType"
            label={personalInfo.accountType}
            isRequired={false}
            isReadOnly
            classNames={{ inputWrapper: "bg-white" }}
          />
        </div>

        <div className="mt-2 flex justify-end gap-3">
          <Button
            type="button"
            variant="flat"
            onPress={() => reset(initialValues)}
          >
            {buttons.reset}
          </Button>
          <Button
            type="submit"
            color="primary"
            isLoading={isPending}
            isDisabled={isPending}
          >
            {buttons.save}
          </Button>
        </div>
      </form>
    </div>
  );
}
