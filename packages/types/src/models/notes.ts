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
export type Category = {
  id: string;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;

};
