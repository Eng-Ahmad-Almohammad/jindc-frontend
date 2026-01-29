"use client";

import { BASE_BACKEND_API } from "@/constants";
import { FooterSocialMediaLinkSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { SocialMediaLink } from "@workspace/types";

export function useCreateSocialMediaLink() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      data,
    }: {
      data: FooterSocialMediaLinkSchema;
    }) => {
      const response = await apiPost<
        SocialMediaLink,
        FooterSocialMediaLinkSchema & SocialMediaLink
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_SOCIAL_MEDIA_LINK,
        lang,
        body: data,
      });

      return response;
    },
  });
}
