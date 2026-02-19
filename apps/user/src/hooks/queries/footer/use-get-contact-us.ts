import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ContactUsPayload } from "@workspace/types";

export function useGetContactUs() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<ContactUsPayload[]>>({
    queryKey: ["GetContactUs"],
    queryFn: async () => {
      const response = await apiGet<ContactUsPayload[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_CONTACT_US,
        lang,
      });

      return response;
    },
  });
}
