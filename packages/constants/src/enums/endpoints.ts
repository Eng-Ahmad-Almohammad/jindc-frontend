/* eslint-disable @typescript-eslint/no-duplicate-enum-values */
export enum BackendEndpoints {
  // datasets
  GET_DATASETS = "/superset/datasets",
  GET_AVAILABLE_DATASETS = "/superset/datasets/available/",
  GET_DATASET_DETAILS = "/superset/datasets/available/DATASET_ID/",
  CREATE_DATASET = "/superset/datasets/",
  GET_CONTENT = "/search",

  // tree
  GET_TOPICS_TREE = "/content/tree/",

  // topics
  GET_TOPIC_DETAILS = "/content/topics/TOPIC_ID/",
  CREATE_TOPIC = "/content/topics/",
  UPDATE_TOPIC = "/content/topics/TOPIC_ID/",
  DELETE_TOPIC = "/content/topics/TOPIC_ID/",

  // sections
  GET_TOPIC_SECTIONS = "/content/topics/TOPIC_ID/sections/",
  GET_SECTION_DETAILS = "/content/topics/TOPIC_ID/sections/SECTION_ID/",
  UPDATE_SECTION = "/content/topics/TOPIC_ID/sections/SECTION_ID/",
  CREATE_SECTION = "/content/topics/TOPIC_ID/sections/",
  DELETE_SECTION = "/content/topics/TOPIC_ID/sections/SECTION_ID/",

  // folders
  GET_SECTION_FOLDERS = "/content/topics/TOPIC_ID/sections/SECTION_ID/folders/",
  UPDATE_FOLDER = "/content/topics/TOPIC_ID/sections/SECTION_ID/folders/FOLDER_ID/",
  CREATE_FOLDER = "/content/topics/TOPIC_ID/sections/SECTION_ID/folders/",
  DELETE_FOLDER = "/content/topics/TOPIC_ID/sections/SECTION_ID/folders/FOLDER_ID/",

  GET_SEARCH = "/search/",
  GET_TOPICS = "/api/v1/content/topics/",
  GET_MAIN_INDICATORS = "/indicators/main/",
  GET_MAIN_TOPICS = "/topics/main/",
  GET_TOPIC_BY_ID = "/api/v1/content/topics/{id}/",
  GET_SECTIONS = "/api/v1/content/topics/{id}/sections/",
  GET_SECTIONS_BY_ID = "/api/v1/content/topics/{topicId}/sections/{sectionId}/",
}
