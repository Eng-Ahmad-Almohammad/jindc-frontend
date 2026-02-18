import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Faq } from "@workspace/types";

export function useGetFaqs() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Faq[]>>({
    queryKey: ["GetFaqs"],
    queryFn: async () => {
      const response = await apiGet<Faq[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_PUBLIC_FAQS,
        lang,
      });

      return response;
    },
  });
}
