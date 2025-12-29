"use client";

import { BASE_BACKEND_API } from "@/constants/urls";
import { useQuery } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";

// Transform API response to Topic format
const transformApiTopicToMainTopic = (topic: Topic): Topic => {
  return {
    id: topic.id,
    type: topic.type,
    name_en: topic.name_en,
    name_ar: topic.name_ar,
    description_en: topic.description_en,
    description_ar: topic.description_ar,
    parent: topic.parent,
    children_count: topic.children_count,
    has_metadata: topic.has_metadata,
    topic_metadata: topic.topic_metadata
      ? {
          id: topic.topic_metadata.id || "",
          icon: topic.topic_metadata.icon || "",
          logo: topic.topic_metadata.logo || null,
          banner: topic.topic_metadata.banner || null,
          quality_standards_file:
            topic.topic_metadata.quality_standards_file || null,
        }
      : {
          id: "",
          icon: "",
          logo: null,
          banner: null,
          quality_standards_file: null,
        },
    created_at: topic.created_at,
    updated_at: topic.updated_at,
  };
};

export const useGetMainTopics = () => {
  const { lang } = useI18n();

  return useQuery<Topic[]>({
    queryKey: ["GetMainTopics", lang],
    queryFn: async () => {
      try {
        const url = `${BASE_BACKEND_API}${BackendEndpoints.GET_TOPICS}`;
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

        console.log("Extracted topics:", topics);

        // Transform API response to Topic format and return directly
        const transformed = topics.map(transformApiTopicToMainTopic);
        console.log("Transformed topics:", transformed);
        return transformed;
      } catch (error) {
        console.error("Error fetching main topics:", error);
        // Return empty array on error instead of throwing
        return [];
      }
    },
  });
};
