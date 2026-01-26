import { Category } from "@workspace/types";

export type Note = {
  id: number;
  category: Category;
  subject: string;
  sender: string;
  note: string;
  date: string;
  status: string;
  email: string;
  created_at: string;
  updated_at: string;
  employee: string;
  feedback: string;
  name: string;
  reference_number: string;
  replied_at: string;
  reply: string;
};
