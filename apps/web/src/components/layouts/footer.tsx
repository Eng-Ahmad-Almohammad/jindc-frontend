"use client";
import { Link } from "@heroui/link";
import { useI18n } from "@workspace/i18n";
import { Facebook, Linkedin, X } from "lucide-react";
import Image from "next/image";
import React from "react";

export function Footer() {
  const { locale } = useI18n();
  const {
    statisticalCalendar,
    transToSearch,
    serviceDataRequest,
    rightToInformation,
    publishingPolicy,
    accessPolicy,
    disclaimer,
    termsConditions,
    privacyPolicy,
    faq,
    address,
    phone,
    email,
    workingHours,
    workingDays,
    contactLinks,
    copyright,
    toolsAndServices,
    usagePolicy,
    contactUs,
  } = locale.web.footer;

  const toolsAndService = [
    statisticalCalendar,

    transToSearch,
    disclaimer,

    serviceDataRequest,
    rightToInformation,
  ];
  const usagePolicies = [
    publishingPolicy,
    accessPolicy,

    termsConditions,
    privacyPolicy,
    faq,
  ];
  const contacts = [address, phone, email, workingHours, workingDays];

  const renderLinkList = (items: string[]) => (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item}>
          <a className="text-white font-light text-md hover:text-gray-300 transition-colors">
            {item}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <footer className="bg-black from-brand-blue to-neutral-aqua  text-white relative z-50 ">
      {/* Upper Section - Four Columns */}
      <div className=" w-[90%] mx-auto px-5 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* column 1: tools and services */}
          <div>
            <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
              {toolsAndServices}
            </h4>
            {renderLinkList(toolsAndService)}
          </div>

          {/* Column 2: Usage Policy */}

          <div>
            <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
              {usagePolicy}
            </h4>
            {renderLinkList(usagePolicies)}
          </div>

          {/* Column 3: Contact Us */}
          <div>
            <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
              {contactUs}
            </h4>
            {renderLinkList(contacts)}
          </div>
          {/* Column 4: Links */}
          <div>
            <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
              {contactLinks}
            </h4>
            <div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="#"
                  className="p-3 rounded-lg bg-white/10  flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label="X (Twitter)"
                >
                  <X className="w-5 h-5 text-white" />
                </a>
                <a
                  href="#"
                  className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                  aria-label="Linkedin"
                >
                  <Linkedin className="w-5 h-5 text-white" />
                </a>

                <a
                  href="#"
                  className="p-3 rounded-lg bg-white/10   flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 text-white" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Logo and Copyright */}
      <div className=" px-6 py-6">
        <div className="w-full">
          {/* Links and Copyright */}

          <div>
            {/* Bottom */}

            <div className="flex align-start  w-[90%] mx-auto border-white/10  justify-between items-center gap-3">
              <div className="flex flex-col w-[90%]  justify-start gap-3">
                {/* Copyright */}
                <div className="text-lg font-light text-center md:text-right">
                  {copyright}
                </div>
              </div>
              {/* Logo Section */}
              <div className="flex items-center gap-4">
                {/* DOS Logo Placeholder - Replace with actual logo */}
                <div className="flex items-center gap-2">
                  <Image
                    src="/images/DOS-white.svg"
                    alt="logo"
                    width={130}
                    height={130}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
