import { useI18n } from "@workspace/i18n";

export function useRefreshPeriodLabel() {
  const { locale } = useI18n();

  const refreshPeriodLabels =
    locale.user.applications.indicatorDetails.refreshPeriodLabels;

  return (period?: string | null) => {
    if (!period) return "—";
    if (!refreshPeriodLabels) return period;

    const normalized = period.toLowerCase();

    return (
      refreshPeriodLabels[
        normalized as keyof typeof refreshPeriodLabels
      ] ?? period
    );
  };
}

