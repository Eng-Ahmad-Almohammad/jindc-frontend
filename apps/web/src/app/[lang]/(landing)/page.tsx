import {
  GovPopulationClock,
  JordanMap,
  MainPopulationClock,
} from "@/components";
import React from "react";

export default function Page() {
  return (
    <section className="w-full gap-4 h-fit  py-6 grid md:grid-cols-[40%_auto]">
      <MainPopulationClock />
      <GovPopulationClock />

      <section
        className="w-full flex justify-center items-center rounded-2xl p-3 bg-white dark:bg-gray-8"
        style={{
          boxShadow: "0 0px 24px 9px rgba(0, 0, 0, 0.1)",
        }}
      >
        <JordanMap
          overlayImage={{
            src: "/map/compass.png",
            alt: "Compass",
            width: 150,
            height: 150,
          }}
        />
      </section>
    </section>
  );
}
