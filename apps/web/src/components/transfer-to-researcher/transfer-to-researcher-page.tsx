"use client";

import { LandingHero } from "@/components";
import {
  TransferToResearcherStep1,
  TransferToResearcherStep2,
  TransferToResearcherStep3,
  TransferToResearcherStepper,
} from "@/components";
import { useGetCurrentCitizenProfile, useGetInstructions } from "@/hooks";
import { useTransferToResearcherDraftStore } from "@/stores";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import { useSession } from "next-auth/react";
import React, { useEffect, useMemo } from "react";

const TOTAL_STEPS = 3;

export function TransferToResearcherPage() {
  const { currentStep, setCurrentStep, clearDraft } =
    useTransferToResearcherDraftStore();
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
  const { next, previous, cancel } = locale.common.global.buttons;

  useEffect(() => {
    if (status === "unauthenticated") {
      push({ href: WebRoutes.LOGIN_PAGE });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  useEffect(() => {
    if (!isProfilePending && profileData?.data?.is_researcher === true) {
      push({ href: WebRoutes.HOME_PAGE });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileData, isProfilePending]);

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

  const step = Math.min(Math.max(currentStep, 1), TOTAL_STEPS);

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleCancel = () => {
    clearDraft();
    push({ href: WebRoutes.HOME_PAGE });
  };

  if (
    status !== "authenticated" ||
    isProfilePending ||
    profile?.is_researcher === true
  ) {
    return null;
  }

  return (
    <section className="flex w-full flex-col gap-4 items-center">
      <LandingHero />

      <section className="flex flex-col gap-6 lg:w-[83vw] pb-10 px-13 lg:px-0 mx-auto rounded-lg w-full max-w-7xl">
        <BreadcrumbsComponent crumbs={crumbs} className="my-6" />

        <TransferToResearcherStepper
          currentStep={step}
          totalSteps={TOTAL_STEPS}
          stepDescriptions={stepDescriptions}
          steps={steps}
        />

        <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-dark-gray-2">
          {step === 1 && (
            <TransferToResearcherStep1
              instructions={instructions}
              instructionText={instructionText}
              isPending={isInstructionsPending}
              next={next}
              onNext={handleNext}
            />
          )}

          {step === 2 && (
            <TransferToResearcherStep2
              userDetails={userDetails}
              profile={profile}
              isPending={isProfilePending}
              locale={locale}
              previous={previous}
              next={next}
              onPrevious={handlePrevious}
              onNext={handleNext}
            />
          )}

          {step === 3 && (
            <TransferToResearcherStep3
              previous={previous}
              cancel={cancel}
              onPrevious={handlePrevious}
              onCancel={handleCancel}
            />
          )}
        </div>
      </section>
    </section>
  );
}
