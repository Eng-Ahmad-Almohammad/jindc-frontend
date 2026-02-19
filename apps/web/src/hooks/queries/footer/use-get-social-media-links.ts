import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { SocialMediaLink } from "@workspace/types";

export function useGetSocialMediaLinks() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<SocialMediaLink[]>>({
    queryKey: ["GetSocialMediaLinks"],
    queryFn: async () => {
      const response = await apiGet<SocialMediaLink[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_PUBLIC_SOCIAL_MEDIA_LINKS,
        lang,
      });

      return response;
    },
  });
}
