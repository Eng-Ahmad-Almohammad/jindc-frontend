import { apiGet } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { SocialMediaLink } from "@workspace/types";

export function useGetSocialMediaLinks({
  BASE_BACKEND_API,
  isPublic = false,
}: {
  BASE_BACKEND_API: string;
  isPublic?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<SocialMediaLink[]>>({
    queryKey: ["GetSocialMediaLinks"],
    queryFn: async () => {
      const response = await apiGet<SocialMediaLink[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: isPublic
          ? BackendEndpoints.GET_PUBLIC_SOCIAL_MEDIA_LINKS
          : BackendEndpoints.GET_SOCIAL_MEDIA_LINKS,
        lang,
      });

      return response;
    },
  });
}
