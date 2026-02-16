import { apiGet } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ContactUsPayload } from "@workspace/types";

export function useGetContactUs({
  BASE_BACKEND_API,
  isPublic = false,
}: {
  BASE_BACKEND_API: string;
  isPublic?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<ContactUsPayload[]>>({
    queryKey: ["GetContactUs"],
    queryFn: async () => {
      const response = await apiGet<ContactUsPayload[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: isPublic
          ? BackendEndpoints.GET_PUBLIC_CONTACT_US
          : BackendEndpoints.GET_CONTACT_US,
        lang,
      });

      return response;
    },
  });
}
