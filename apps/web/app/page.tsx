import { LangKey } from "@workspace/i18n";
import { redirect } from "next/navigation";

export default async function Page() {
  redirect(LangKey.ARABIC);
}
