"use client";
import { useI18n } from "@workspace/i18n";
import { Facebook, Linkedin, X } from "lucide-react";
import Image from "next/image";
import React from "react";

export function Footer() {
  const { locale } = useI18n();

  const toolsAndServices = [
    {
      name: locale?.web?.footer?.statisticalCalendar,
    },
    {
      name: locale?.web?.footer?.transToSearch,
    },
    {
      name: locale?.web?.footer?.serviceDataRequest,
    },
    {
      name: locale?.web?.footer?.rightToInformation,
    },
  ];
  const usagePolicy = [
    {
      name: locale?.web?.footer?.publishingPolicy,
    },
    {
      name: locale?.web?.footer?.accessPolicy,
    },
    {
      name: locale?.web?.footer?.disclaimer,
    },
    {
      name: locale?.web?.footer?.termsConditions,
    },
    {
      name: locale?.web?.footer?.privacyPolicy,
    },
    {
      name: locale?.web?.footer?.faq,
    },
  ];
  const contactUs = [
    {
      name: locale?.web?.footer?.address,
    },
    {
      name: locale?.web?.footer?.phone,
    },
    {
      name: locale?.web?.footer?.email,
    },
    {
      name: locale?.web?.footer?.workingHours,
    },
    {
      name: locale?.web?.footer?.workingDays,
    },
  ];

  return (
    <footer className="bg-black from-brand-blue to-neutral-aqua  text-white relative z-50 ">
      {/* Upper Section - Four Columns */}
      <div className=" w-[90%] mx-auto px-5 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* column 1: tools and services */}
          <div>
            <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
              {locale?.web?.footer?.toolsAndServices}
            </h4>
            <ul className="space-y-2">
              {toolsAndServices.map((item) => (
                <li key={item.name}>
                  <a className="text-white font-light! text-md hover:text-gray-300 transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Usage Policy */}

          <div>
            <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
              {locale?.web?.footer?.usagePolicy}
            </h4>
            <ul className="space-y-2">
              {usagePolicy.map((item) => (
                <li key={item.name}>
                  <a className="text-white font-light! text-md hover:text-gray-300 transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div>
            <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
              {locale?.web?.footer?.contactUs}
            </h4>
            <ul className="space-y-2 ">
              {contactUs.map((item) => (
                <li key={item.name} className="font-light! text-md">
                  <span className="font-light! text-md">{item.name}:</span>{" "}
                </li>
              ))}
            </ul>
          </div>
          {/* Column 3: Contact Us */}
          <div>
            <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
              {locale?.web?.footer?.contactLinks}
            </h4>
            <div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="#"
                  className="p-3 rounded-lg bg-white/10  flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label="Apple App Store"
                >
                  <X className="w-5 h-5 text-white" />
                </a>
                <a
                  href="#"
                  className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                  aria-label="Google Play Store"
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

          <div className="flex flex-col items-center justify-center gap-3 text-sm">
            {/* Bottom */}

            <div className="flex align-start  w-full border-white/10  justify-end gap-3">
              <div className="flex flex-col w-[90%]  justify-start gap-3">
                {/* Copyright */}
                <div className="text-lg font-light text-center md:text-right">
                  {locale?.web?.footer?.copyright}
                </div>
              </div>
              {/* Logo Section */}
              <div className="flex items-center gap-4">
                {/* DOS Logo Placeholder - Replace with actual logo */}
                <div className="flex items-center gap-2">
                  <Image
                    src="/Final-Logo.svg"
                    alt="logo"
                    width={80}
                    height={80}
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
