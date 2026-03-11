"use client";

import { ProfileLoadingSkeleton } from "@/components";
import { useGetCurrentCitizenProfile } from "@/hooks";
import { useUpdateCurrentCitizenPhone } from "@/hooks";
import { ProfileDetailsSchema, profileDetailsSchema } from "@/schemas";
import { Button, addToast } from "@heroui/react";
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
  console.log("profile", profile);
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
    let countryCode = "JO";
    let phoneNumber = "";

    // Use structured phone fields from API if available
    if (profile?.phone_country_code && profile?.phone_national_number) {
      const countriesList = getCountries();
      for (const iso of countriesList ?? []) {
        const code = getCountryCallingCode(iso);
        if (code === profile.phone_country_code) {
          countryCode = iso;
          break;
        }
      }
      phoneNumber = profile.phone_national_number;
    }

    const accountType = profile?.is_researcher
      ? personalInfo?.researcher
      : personalInfo?.accountTypeVisitor;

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
    const response = await updatePhone({
      phone_number: fullPhone,
    });

    addToast({
      title:
        response?.message ??
        (response?.success ? "Saved." : "Something went wrong."),
      color: response?.success ? "success" : "danger",
    });
  };

  if (isProfileLoading) {
    return <ProfileLoadingSkeleton />;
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
            isDisabled
            classNames={{ inputWrapper: "bg-white" }}
          />

          <CustomInput<ProfileDetailsSchema>
            control={control}
            name="email"
            label={personalInfo.email}
            isRequired={false}
            isDisabled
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
            isDisabled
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
