import { Locale } from "@workspace/i18n";
import * as z from "zod";

import { numberSchema } from "@workspace/schemas";

export const governorateClockSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    number_of_population_in_end_of_year: numberSchema({
      locale,
      type: "positiveInteger",
      isOptional: false,
    }).transform((value) => value?.toString()),
    growth_rate_of_population: numberSchema({
      locale,
      type: "decimal",
      isOptional: false,
    }).transform((value) => value?.toString()),
  });

export type GovernorateClockSchema = z.infer<
  ReturnType<typeof governorateClockSchema>
>;
