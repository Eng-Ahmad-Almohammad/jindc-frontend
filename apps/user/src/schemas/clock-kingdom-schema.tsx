import * as z from "zod";
import { Locale } from "@workspace/i18n";
import { numberSchema } from "@/schemas";
export const clockKingdomSchema = ({ locale}: { locale: Locale   }) =>
  z.object({
      malePercentage: numberSchema({
        type: "percentage",
        locale: locale,
        isOptional: false,
        min: 0,
      }),
    
      femalePercentage: numberSchema({
        type: "percentage",
        locale: locale,
        isOptional: false,
        min: 0,
      })
    ,
jordanianNumber:  numberSchema({
        type: "integer",
        locale: locale,
        isOptional: false,
        min: 0,
      }),
nonJordanianNumber: numberSchema({
        type: "integer",
        locale: locale,
        isOptional: false,
        min: 0,
      }),

jordanianGrowthRate: numberSchema({
        type: "decimal",
        locale: locale,
        isOptional: false,
        min: 0,
      }),

nonJordanianGrowthRate: numberSchema({
        type: "decimal",
        locale: locale,
        isOptional: false,
        min: 0,
      }),
  })
//     .superRefine((data, ctx) => {
//   if (data.malePercentage + data.femalePercentage !== 1) {
//     ctx.addIssue({
//     path: ["malePercentage", "femalePercentage"],
//     code: "custom",
//       message: "Male and female percentage must sum to 100",
//     });
//   }
// });

export type ClockKingdomSchema = z.infer<ReturnType<typeof clockKingdomSchema>>;
