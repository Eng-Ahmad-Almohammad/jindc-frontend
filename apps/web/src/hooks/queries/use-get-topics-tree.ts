"use client";

import { BASE_BACKEND_API } from "@/constants";
import { Endpoints } from "@/enums";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse, apiGetPaginated } from "@workspace/api";
import { useI18n } from "@workspace/i18n";
import { TopicTreeBranch } from "@workspace/types";

const dummyTopicsTree: TopicTreeBranch[] = [
  {
    id: "1",
    name_en: "Science",
    name_ar: "علوم",
    description_en: "All about science",
    description_ar: "كل شيء عن العلوم",
    sections: [
      {
        id: "1-1",
        name_en: "Physics",
        name_ar: "فيزياء",
        description_en: "The study of matter and energy",
        description_ar: "دراسة المادة والطاقة",
        folders: [
          {
            id: "1-1-1",
            name_en: "Classical Mechanics",
            name_ar: "الميكانيكا الكلاسيكية",
            description_en: "The study of motion of bodies",
            description_ar: "دراسة حركة الأجسام",
          },
          {
            id: "1-1-2",
            name_en: "Quantum Mechanics",
            name_ar: "الميكانيكا الكمومية",
            description_en: "The study of particles at atomic scales",
            description_ar: "دراسة الجسيمات على المقاييس الذرية",
          },
          {
            id: "1-1-3",
            name_en: "Thermodynamics",
            name_ar: "الديناميكا الحرارية",
            description_en: "The study of heat and temperature",
            description_ar: "دراسة الحرارة ودرجة الحرارة",
          },
        ],
      },
      {
        id: "1-2",
        name_en: "Chemistry",
        name_ar: "كيمياء",
        description_en: "The study of substances and reactions",
        description_ar: "دراسة المواد والتفاعلات",
        folders: [
          {
            id: "1-1-1",
            name_en: "Classical Mechanics",
            name_ar: "الميكانيكا الكلاسيكية",
            description_en: "The study of motion of bodies",
            description_ar: "دراسة حركة الأجسام",
          },
          {
            id: "1-1-2",
            name_en: "Quantum Mechanics",
            name_ar: "الميكانيكا الكمومية",
            description_en: "The study of particles at atomic scales",
            description_ar: "دراسة الجسيمات على المقاييس الذرية",
          },
          {
            id: "1-1-3",
            name_en: "Thermodynamics",
            name_ar: "الديناميكا الحرارية",
            description_en: "The study of heat and temperature",
            description_ar: "دراسة الحرارة ودرجة الحرارة",
          },
        ],
      },
      {
        id: "1-3",
        name_en: "Biology",
        name_ar: "أحياء",
        description_en: "The study of living organisms",
        description_ar: "دراسة الكائنات الحية",
        folders: [
          {
            id: "1-1-1",
            name_en: "Classical Mechanics",
            name_ar: "الميكانيكا الكلاسيكية",
            description_en: "The study of motion of bodies",
            description_ar: "دراسة حركة الأجسام",
          },
          {
            id: "1-1-2",
            name_en: "Quantum Mechanics",
            name_ar: "الميكانيكا الكمومية",
            description_en: "The study of particles at atomic scales",
            description_ar: "دراسة الجسيمات على المقاييس الذرية",
          },
          {
            id: "1-1-3",
            name_en: "Thermodynamics",
            name_ar: "الديناميكا الحرارية",
            description_en: "The study of heat and temperature",
            description_ar: "دراسة الحرارة ودرجة الحرارة",
          },
        ],
      },
    ],
    dashboards: [],
  },
  {
    id: "2",
    name_en: "Technology",
    name_ar: "تكنولوجيا",
    description_en: "All about technology",
    description_ar: "كل شيء عن التكنولوجيا",
    sections: [
      {
        id: "2-1",
        name_en: "Information Technology",
        name_ar: "تكنولوجيا المعلومات",
        description_en: "The study of computer systems and networks",
        description_ar: "دراسة أنظمة الكمبيوتر والشبكات",
        folders: [
          {
            id: "1-1-1",
            name_en: "Classical Mechanics",
            name_ar: "الميكانيكا الكلاسيكية",
            description_en: "The study of motion of bodies",
            description_ar: "دراسة حركة الأجسام",
          },
          {
            id: "1-1-2",
            name_en: "Quantum Mechanics",
            name_ar: "الميكانيكا الكمومية",
            description_en: "The study of particles at atomic scales",
            description_ar: "دراسة الجسيمات على المقاييس الذرية",
          },
          {
            id: "1-1-3",
            name_en: "Thermodynamics",
            name_ar: "الديناميكا الحرارية",
            description_en: "The study of heat and temperature",
            description_ar: "دراسة الحرارة ودرجة الحرارة",
          },
        ],
      },
      {
        id: "2-2",
        name_en: "Electronics",
        name_ar: "إلكترونيات",
        description_en: "The study of electronic devices and circuits",
        description_ar: "دراسة الأجهزة والدوائر الإلكترونية",
      },
    ],
    dashboards: [],
  },
  {
    id: "3",
    name_en: "Mathematics",
    name_ar: "رياضيات",
    description_en: "All about mathematics",
    description_ar: "كل شيء عن الرياضيات",
    sections: [
      {
        id: "3-1",
        name_en: "Algebra",
        name_ar: "جبر",
        description_en: "The study of mathematical symbols and rules",
        description_ar: "دراسة الرموز والقواعد الرياضية",
      },
      {
        id: "3-2",
        name_en: "Geometry",
        name_ar: "هندسة",
        description_en: "The study of shapes and spaces",
        description_ar: "دراسة الأشكال والفراغات",
      },
    ],
    dashboards: [],
  },
  {
    id: "4",
    name_en: "Arts",
    name_ar: "فنون",
    description_en: "All about arts",
    description_ar: "كل شيء عن الفنون",
    sections: [
      {
        id: "4-1",
        name_en: "Painting",
        name_ar: "رسم",
        description_en: "The art of applying paint",
        description_ar: "فن تطبيق الطلاء",
      },
    ],
  },
  {
    id: "5",
    name_en: "History",
    name_ar: "تاريخ",
    description_en: "All about history",
    description_ar: "كل شيء عن التاريخ",
    sections: [
      {
        id: "5-1",
        name_en: "Ancient History",
        name_ar: "التاريخ القديم",
        description_en: "The study of ancient civilizations",
        description_ar: "دراسة الحضارات القديمة",
      },
    ],
  },
  {
    id: "6",
    name_en: "Literature",
    name_ar: "أدب",
    description_en: "All about literature",
    description_ar: "كل شيء عن الأدب",
    sections: [
      {
        id: "6-1",
        name_en: "Poetry",
        name_ar: "شعر",
        description_en: "The art of rhythmical composition",
        description_ar: "فن التأليف الإيقاعي",
      },
      {
        id: "6-2",
        name_en: "Novels",
        name_ar: "روايات",
        description_en: "Long fictional narratives",
        description_ar: "سرديات خيالية طويلة",
      },
    ],
  },
];

export const useGetTopicsTree = () => {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<TopicTreeBranch>>({
    queryKey: ["GetTopicsTree"],
    queryFn: async () => {
      const topicsTree = await apiGetPaginated<TopicTreeBranch>({
        baseUrl: BASE_BACKEND_API,
        endpoint: Endpoints.GET_TOPICS_TREE,
        lang,
      });

      return {
        payload: topicsTree || dummyTopicsTree,
      } as unknown as CustomPaginatedResponse<TopicTreeBranch>;
    },
  });
};
