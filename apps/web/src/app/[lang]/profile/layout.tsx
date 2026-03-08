import { LandingHero, ProfileAuthGuard, ProfileHero } from "@/components";
import { LayoutCustomProps } from "@workspace/types";
import React from "react";

export default async function Layout({
  children,
}: Readonly<LayoutCustomProps>) {
  return (
    <>
      <LandingHero />
      <main className="container mx-auto flex flex-col gap-4 p-5 w-full max-w-7xl pb-20">
        <ProfileAuthGuard>
          <ProfileHero />
          {children}
        </ProfileAuthGuard>
      </main>
    </>
  );
}
