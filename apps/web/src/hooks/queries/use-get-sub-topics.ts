"use client";

import { BASE_BACKEND_API } from "@/constants/urls";
import { useQuery } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Section } from "@workspace/types";

// Transform API response to MainTopic format
const transformApiSectionToSection = (Section: Section): Section => {
  return {
    id: Section.id,
    name_en: Section.name_en,
    name_ar: Section.name_ar,
    description_en: Section.description_en,
    description_ar: Section.description_ar,
    topic_metadata: Section.topic_metadata
      ? {
          icon: Section.topic_metadata.icon || "",
          quality_standards_file:
            Section.topic_metadata.quality_standards_file || "",
        }
      : {
          icon: "",
          quality_standards_file: "",
        },
  };
};

export const useGetSubTopics = (topicId: string) => {
  const { lang } = useI18n();

  return useQuery<Section[]>({
    queryKey: ["GetSubTopics", lang, topicId],
    queryFn: async () => {
      try {
        const url = `${BASE_BACKEND_API}${BackendEndpoints.GET_SECTIONS.replace("{id}", topicId)}`;
        console.log("Fetching from URL:", url);
        console.log("BASE_BACKEND_API:", BASE_BACKEND_API);

        // Fetch directly from the API
        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Accept-Language": lang,
          },
        });

        console.log("Response status:", response.status);
        console.log("Response OK:", response.ok);

        // Check if response is OK
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const rawData = await response.json();
        console.log("Raw API response:", rawData);

        // Extract topics from the new API response structure
        // The API now returns: { success: true, data: [...] }
        let sections: Section[] = [];

        if (rawData?.data && Array.isArray(rawData.data)) {
          sections = rawData.data;
        } else if (Array.isArray(rawData)) {
          // Fallback: if response is directly an array
          sections = rawData;
        }

        console.log("Extracted sections:", sections);

        // Transform API response to MainTopic format and return directly
        const transformed = sections.map(transformApiSectionToSection);
        console.log("Transformed sections:", transformed);
        return transformed;
      } catch (error) {
        console.error("Error fetching sections:", error);
        // Return empty array on error instead of throwing
        return [];
      }
    },
  });
};
