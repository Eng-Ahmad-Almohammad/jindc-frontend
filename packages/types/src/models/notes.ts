export type Note = {
  id: number;
  category: string;
  subject: string;
  sender: string;
  note: string;
  date: string;
  status: "مفتوحة" | "مغلقة";
  email: string;
};
