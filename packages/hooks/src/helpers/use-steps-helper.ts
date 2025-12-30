"use client";

import { useCustomRouter } from "@workspace/hooks";
import { usePathname } from "next/navigation";
import { useMemo } from "react";

type StepObject = {
  route: string;
  previousRoute?: string;
  nextRoute?: string;
  handleNext?: () => Promise<void>;
};

interface StepsHelperProps {
  steps: StepObject[];
  isSafeToNavigate: boolean;
  setIsSafeToNavigate: (value: boolean) => void;
}

export function useStepsHelper({
  isSafeToNavigate,
  steps,
  setIsSafeToNavigate,
}: StepsHelperProps) {
  const { push } = useCustomRouter();
  const pathname = usePathname();

  const { currentStep, stepIndex, isFirstStep, isLastStep } = useMemo(() => {
    const pathnameSegments = pathname.split("/");
    const lastPathnameSegment = pathnameSegments[pathnameSegments.length - 1];

    const currentStep = steps.find(({ route }) => {
      const routeSegments = route.split("/");
      const lastRouteSegment = routeSegments[routeSegments.length - 1];

      return lastPathnameSegment === lastRouteSegment;
    });

    const stepIndex = steps.findIndex(({ route }) => {
      const routeSegments = route.split("/");
      const lastRouteSegment = routeSegments[routeSegments.length - 1];

      return lastPathnameSegment === lastRouteSegment;
    });

    const isFirstStep = stepIndex === 0;
    const isLastStep = stepIndex === steps?.length - 1;

    return { currentStep, stepIndex, isFirstStep, isLastStep };
  }, [pathname, steps]);

  const prev = async () => {
    if (currentStep?.previousRoute) {
      push({ href: currentStep.previousRoute });
    }
  };

  const next = async () => {
    if (isSafeToNavigate) {
      setIsSafeToNavigate(false);

      if (currentStep?.nextRoute) {
        push({ href: currentStep.nextRoute });
      } else if (currentStep?.handleNext) {
        await currentStep.handleNext();
      }
    }
  };

  return {
    prev,
    next,
    currentStep,
    stepIndex,
    isFirstStep,
    isLastStep,
  };
}
