"use client";

import { useEffect } from "react";

export default function FlourishPage() {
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
    <div className="w-full h-full p-6">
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
  );
}
