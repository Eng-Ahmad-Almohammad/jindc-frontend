export type InstructionService =
  | "transfer_to_researcher"
  | "statistical_data_request";

export type Instruction = {
  id: string;
  service: InstructionService;
  text_ar: string;
  text_en: string;
  created_at: string;
  updated_at: string;
};
