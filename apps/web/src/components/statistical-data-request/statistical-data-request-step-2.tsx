"use client";

import { Button, Skeleton } from "@heroui/react";
import type { CurrentCitizenProfile } from "@workspace/types";
import React from "react";

type StatisticalDataRequestStep2Props = {
  userDetails: string;
  profile: CurrentCitizenProfile | null | undefined;
  isPending: boolean;
  locale: {
    web: {
      profile: {
        personalInfo: {
          fullName: string;
          email: string;
          phoneNumber: string;
        };
      };
    };
  };
  previous: string;
  next: string;
  onPrevious: () => void;
  onNext: () => void;
};

export function StatisticalDataRequestStep2({
  userDetails,
  profile,
  isPending,
  locale,
  previous,
  next,
  onPrevious,
  onNext,
}: StatisticalDataRequestStep2Props) {
  return (
    <>
      <h2 className="text-lg font-semibold mb-4">{userDetails}</h2>
      {isPending ? (
        <Skeleton className="h-32 w-full rounded-lg" />
      ) : profile ? (
        <div className="grid gap-2 md:grid-cols-2">
          <div>
            <span className="text-sm text-default-500">
              {locale.web.profile.personalInfo.fullName}:
            </span>
            <p className="font-medium">{profile.full_name}</p>
          </div>
          <div>
            <span className="text-sm text-default-500">
              {locale.web.profile.personalInfo.email}:
            </span>
            <p className="font-medium">{profile.email || "-"}</p>
          </div>
          <div>
            <span className="text-sm text-default-500">
              {locale.web.profile.personalInfo.phoneNumber}:
            </span>
            <p className="font-medium">{profile.phone_number || "-"}</p>
          </div>
        </div>
      ) : (
        <p className="text-default-500">-</p>
      )}
      <div className="mt-6 flex justify-between">
        <Button variant="bordered" onPress={onPrevious}>
          {previous}
        </Button>
        <Button color="primary" onPress={onNext}>
          {next}
        </Button>
      </div>
    </>
  );
}
