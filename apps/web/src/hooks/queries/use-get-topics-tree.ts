"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";

const transformApiTopicToMainTopicTree = (
  topic: Topic,
): Topic => {
  return {
    id: topic.id,
    name_en: topic.name_en,
    name_ar: topic.name_ar,
    description_en: topic.description_en,
    description_ar: topic.description_ar,
    topic_metadata: topic.topic_metadata,
    children_hierarchy: topic.children_hierarchy?.map((section) => ({
      id: section.id,
      name_en: section.name_en,
      name_ar: section.name_ar,
      description_en: section.description_en,
      description_ar: section.description_ar,
      metadata: section.metadata,
      children_hierarchy: section.children_hierarchy,
      dashboards: section.dashboards,
    })),
  };
};

export const useGetTopicsTree = () => {
  const { lang } = useI18n();

  return useQuery<Topic[]>({
    queryKey: ["topics-tree", lang],
    queryFn: async () => {
      try {
        const url = `${BASE_BACKEND_API}${BackendEndpoints.GET_TOPICS_TREE}`;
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
        let topics: Topic[] = [];

        if (rawData?.data && Array.isArray(rawData.data)) {
          topics = rawData.data;
        } else if (Array.isArray(rawData)) {
          // Fallback: if response is directly an array
          topics = rawData;
        }

        console.log("Extracted topics tree:", topics);

        // Transform API response to Topic format and return directly
        const transformed = topics.map(transformApiTopicToMainTopicTree);
        console.log("Transformed topics tree:", transformed);
        return transformed;
      } catch (error) {
        console.error("Error fetching topics tree:", error);
        // Return empty array on error instead of throwing
        return [];
      }
    },
  });
};
