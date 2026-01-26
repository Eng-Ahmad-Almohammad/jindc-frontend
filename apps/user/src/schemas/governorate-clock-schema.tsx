import * as z from "zod";

export const governorateClockSchema = () =>
  z.object({
    number_of_population_in_end_of_year: z.string(),
    growth_rate_of_population: z.string(),
  });

export type GovernorateClockSchema = z.infer<
  ReturnType<typeof governorateClockSchema>
>;
