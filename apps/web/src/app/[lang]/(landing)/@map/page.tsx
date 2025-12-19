import { JordanMap } from "@/components";
import React from "react";

export default async function Page() {
  return (
    <section className="w-full flex justify-center items-center rounded-2xl p-3 bg-white dark:bg-gray-8">
      <JordanMap />
    </section>
  );
}
