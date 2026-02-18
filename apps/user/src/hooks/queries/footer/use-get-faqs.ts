import { apiGet } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Faq } from "@workspace/types";

export function useGetFaqs({
  BASE_BACKEND_API,
  isPublic = false,
}: {
  BASE_BACKEND_API: string;
  isPublic?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Faq[]>>({
    queryKey: ["GetFaqs", isPublic],
    queryFn: async () => {
      const response = await apiGet<Faq[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: isPublic
          ? BackendEndpoints.GET_PUBLIC_FAQS
          : BackendEndpoints.GET_ADMIN_FAQS,
        lang,
      });

      return response;
    },
  });
}
