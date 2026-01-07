import { Folder } from "./folders";
import { Governorate } from "./governorate";
import { Section } from "./sections";
import { Topic } from "./topics";

export type ContentType = "section" | "topic" | "governorate";

export type ContentResource = Topic | Section | Folder | Governorate;
