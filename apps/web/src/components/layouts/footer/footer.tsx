"use client";
import {
  ContactUsSection,
  PlatformsSection,
  PoliciesSection,
  SocialMediaList,
  ToolsSection,
} from "@/components";
import { useI18n } from "@workspace/i18n";
import Image from "next/image";
import React from "react";

export function Footer() {
  const { locale } = useI18n();

  const { copyright } = locale.web.footer;

  return (
    <footer className="bg-black from-brand-blue to-neutral-aqua xl:w-[88vw] w-full mx-auto text-white relative z-50 ">
      <div className="w-[90%] mx-auto px-5 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <ToolsSection />
        <PoliciesSection />
        <PlatformsSection />
        <ContactUsSection />
        <SocialMediaList />
      </div>

      <div className="w-[90%] mx-auto px-10 py-6 flex flex-col md:flex-row justify-between items-center gap-2">
        <p className="text-lg font-light text-center md:text-right">
          {copyright}
        </p>

        <Image
          src="/images/DOS-Transparent-white.png"
          alt="logo"
          width={130}
          height={130}
        />
      </div>
    </footer>
  );
}
