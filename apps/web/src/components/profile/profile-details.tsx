"use client";

import { ProfileDetailsSchema, profileDetailsSchema } from "@/schemas";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { SelectOption } from "@workspace/types";
import { CustomDropdown, CustomInput } from "@workspace/ui";
import { IdCard } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";

export function ProfileDetails() {
  const { locale } = useI18n();
  const { personalInfo } = locale.web.profile;
  const { buttons } = locale.common.global;

  const countries: SelectOption[] = [
    { id: "+962", label: "الأردن (+962)" },
    { id: "+966", label: "السعودية (+966)" },
    { id: "+971", label: "الإمارات (+971)" },
    { id: "+974", label: "قطر (+974)" },
    { id: "+965", label: "الكويت (+965)" },
    { id: "+973", label: "البحرين (+973)" },
    { id: "+968", label: "عمان (+968)" },
    { id: "+20", label: "مصر (+20)" },
  ];

  const { control, handleSubmit, reset } = useForm<ProfileDetailsSchema>({
    mode: "all",
    resolver: zodResolver(profileDetailsSchema({ locale })),
    defaultValues: {
      fullName: "أحمد محمد العلي",
      email: "ahmed.mohammed@example.com",
      accountType: "زائر",
      countryCode: "+962",
      phoneNumber: "791234567",
    },
  });

  const onSubmit = (data: ProfileDetailsSchema) => {
    // TODO: integrate with real profile update API
    console.log("Profile details submit", data);
  };

  return (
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
          classNames={{ trigger: "bg-white" }}
        />

        <CustomInput<ProfileDetailsSchema>
          control={control}
          name="phoneNumber"
          label={personalInfo.phoneNumber}
          placeholder="791234567"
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
          onPress={() =>
            reset({
              fullName: "أحمد محمد العلي",
              email: "ahmed.mohammed@example.com",
              accountType: "زائر",
              countryCode: "+962",
              phoneNumber: "791234567",
            })
          }
        >
          {buttons.reset}
        </Button>
        <Button type="submit" color="primary">
          {buttons.save}
        </Button>
      </div>
    </form>
  );
}
