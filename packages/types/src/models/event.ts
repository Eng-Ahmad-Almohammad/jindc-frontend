import { Section } from "./sections";
import { Topic } from "./topics";

export type Event = {
  id: string;
  event_date: string;
  name_ar: string;
  name_en: string;
  topic: Topic;
  section: Section | null;
  description_ar: string;
  description_en: string;
  place_ar: string;
  place_en: string;
  recurrence: string;
  event_color: string;
  image: string;
  created_at: Date;
  updated_at: Date;
  occurrence_date: Date;
};
