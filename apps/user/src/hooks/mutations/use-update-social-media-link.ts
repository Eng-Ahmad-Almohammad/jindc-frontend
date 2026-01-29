"use client";

import { BASE_BACKEND_API } from "@/constants";
import { FooterSocialMediaLinkSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPatch } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { SocialMediaLink } from "@workspace/types";

export function useUpdateSocialMediaLink() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: FooterSocialMediaLinkSchema;
    }) => {
      const response = await apiPatch<
        SocialMediaLink,
        FooterSocialMediaLinkSchema & Partial<SocialMediaLink>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_SOCIAL_MEDIA_LINK,
        lang,
        endpointReplacements: {
          LINK_ID: id,
        },
        body: data,
      });

      return response;
    },
  });
}
