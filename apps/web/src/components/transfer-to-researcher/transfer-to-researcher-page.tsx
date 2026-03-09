"use client";

import { LandingHero } from "@/components";
import { useGetCurrentCitizenProfile, useGetInstructions } from "@/hooks";
import { Button, Skeleton } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import { useSession } from "next-auth/react";
import React, { useEffect, useMemo, useState } from "react";

import { TransferToResearcherForm } from "./transfer-to-researcher-form";

const TOTAL_STEPS = 3;

export function TransferToResearcherPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const { locale, lang } = useI18n();
  const { status } = useSession();
  const { push } = useCustomRouter();

  const { breadcrumbs } = locale.web.applications;
  const { instructions, userDetails, steps, stepDescriptions } =
    locale.web.applications.transferToResearcher;

  const { data: instructionsData, isPending: isInstructionsPending } =
    useGetInstructions();
  const { data: profileData, isPending: isProfilePending } =
    useGetCurrentCitizenProfile();

  const { next, previous } = locale.common.global.buttons;

  useEffect(() => {
    if (status === "unauthenticated" || status !== "loading") {
      push({ href: WebRoutes.LOGIN_PAGE });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const transferInstruction = useMemo(
    () =>
      (instructionsData?.data || []).find(
        (i) => i.service === "transfer_to_researcher",
      ),
    [instructionsData?.data],
  );

  const instructionText = transferInstruction
    ? localize({ object: transferInstruction, lang, key: "text" })
    : null;

  const profile = profileData?.data;

  const crumbs = [
    { title: breadcrumbs.home, route: WebRoutes.HOME_PAGE },
    {
      title: breadcrumbs.transferToResearcher,
      route: WebRoutes.TRANSFER_TO_RESEARCHER_PAGE,
    },
  ];

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  if (status !== "authenticated") {
    return null;
  }

  return (
    <section className="flex w-full flex-col gap-4 items-center">
      <LandingHero />

      <section className="flex flex-col gap-6 lg:w-[83vw] pb-10 px-13 lg:px-0 mx-auto rounded-lg w-full max-w-7xl">
        <BreadcrumbsComponent crumbs={crumbs} className="my-6" />

        <div className="flex flex-col gap-2 mb-4">
          <div className="grid grid-cols-3 text-xs text-default-500">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex justify-center">
                <span
                  className={
                    step === currentStep ? "font-semibold text-foreground" : ""
                  }
                >
                  {
                    stepDescriptions[
                      `step${step}` as keyof typeof stepDescriptions
                    ]
                  }
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`h-2 rounded-full transition-colors ${
                  step <= currentStep ? "bg-primary" : "bg-default-200"
                }`}
                aria-label={`${steps[`step${step}` as keyof typeof steps]} ${step} ${TOTAL_STEPS}`}
              />
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-dark-gray-2">
          {currentStep === 1 && (
            <>
              <h2 className="text-lg font-semibold mb-4">{instructions}</h2>
              {isInstructionsPending ? (
                <Skeleton className="h-24 w-full rounded-lg" />
              ) : (
                <p className="text-default-600 whitespace-pre-wrap">
                  {instructionText || "-"}
                </p>
              )}
              <div className="mt-6 flex justify-end">
                <Button color="primary" onPress={handleNext}>
                  {next}
                </Button>
              </div>
            </>
          )}

          {currentStep === 2 && (
            <>
              <h2 className="text-lg font-semibold mb-4">{userDetails}</h2>
              {isProfilePending ? (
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
                <Button variant="bordered" onPress={handlePrevious}>
                  {previous}
                </Button>
                <Button color="primary" onPress={handleNext}>
                  {next}
                </Button>
              </div>
            </>
          )}

          {currentStep === 3 && (
            <>
              <TransferToResearcherForm />
              <div className="mt-4">
                <Button variant="bordered" onPress={handlePrevious}>
                  {previous}
                </Button>
              </div>
            </>
          )}
        </div>
      </section>
    </section>
  );
}
