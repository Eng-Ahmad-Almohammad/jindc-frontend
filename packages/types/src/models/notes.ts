export type Note = {
  id: number;
  category: string;
  sender: string;
  note: string;
  date: string;
  status: "مفتوحة" | "مغلقة";
  email: string;
};