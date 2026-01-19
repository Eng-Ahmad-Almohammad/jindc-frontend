"use client";

import React, { useEffect } from "react";

import { LandingHero } from "../landing";

export function AcceleratingKPIs() {
  useEffect(() => {
    // Load Flourish script
    if (
      !document.querySelector(
        'script[src="https://public.flourish.studio/resources/embed.js"]',
      )
    ) {
      const script = document.createElement("script");
      script.src = "https://public.flourish.studio/resources/embed.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div>
      <LandingHero />
      <div className="w-full h-full pt-5 max-w-7xl mx-auto">
        <div
          className="flourish-embed flourish-bar-chart-race"
          data-src="visualisation/20051889"
        ></div>

        <hr style={{ border: "2px solid #008b8b", margin: "20px 0" }} />

        <div
          className="flourish-embed flourish-bar-chart-race"
          data-src="visualisation/20108600"
        ></div>

        <hr style={{ border: "2px solid #008b8b", margin: "20px 0" }} />

        <div
          className="flourish-embed flourish-bar-chart-race"
          data-src="visualisation/20295292"
        ></div>

        <hr style={{ border: "2px solid #008b8b", margin: "20px 0" }} />

        <div
          className="flourish-embed flourish-chart"
          data-src="visualisation/20338313"
        ></div>

        <hr style={{ border: "2px solid #008b8b", margin: "20px 0" }} />

        <div className="flourish-embed" data-src="story/2722005"></div>

        <hr style={{ border: "2px solid #008b8b", margin: "20px 0" }} />

        <div
          className="flourish-embed flourish-bar-chart-race"
          data-src="visualisation/20410320"
        ></div>
      </div>
    </div>
  );
}
