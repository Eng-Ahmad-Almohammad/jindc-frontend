import { EmperorUIConfig } from "@js-empire/emperor-ui";
import { Lang, LangKey } from "@workspace/i18n";

export const getEmperorUIConfig = ({
  lang,
}: {
  lang: Lang;
}): EmperorUIConfig => ({
  layout: {
    withScaffold: false,
  },
  interLocalization: {
    languages: [LangKey.ARABIC, LangKey.ENGLISH],
    defaultLanguage: LangKey.ARABIC,
    isMultiLingual: true,
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
    locales: {
      ar: {
        atoms: {
          uploader: {
            errorUploadedTypes:
              "الملفات المرفوعة غير مدعومة. الأنواع المسموحة ",
            maxSizeExceededError: "حجم الملف يزيد عن الحد المسموح به 5MB",
            selectionTypes: "JPG, PNG، حجم الملف لا يزيد عن 5MB",
          },
        },
      },
      en: {
        atoms: {
          uploader: {
            errorUploadedTypes:
              "Uploaded files are not supported. Allowed types: ",
            maxSizeExceededError: "File size exceeds the allowed limit",
            selectionTypes: "JPG, PNG, file size no more than 5MB",
          },
        },
      },
    },
  },
});
