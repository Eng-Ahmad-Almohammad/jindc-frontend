"use client";

import { CarouselContextValue } from "@workspace/ui";
import { ReactNode, createContext, useContext } from "react";
import React from "react";

const CarouselContext = createContext<CarouselContextValue | undefined>(
  undefined,
);

export function CarouselProvider({
  children,
  selectedKey,
  setSelectedKey,
}: { children: ReactNode } & CarouselContextValue) {
  return (
    <CarouselContext.Provider
      value={{
        selectedKey,
        setSelectedKey,
      }}
    >
      {children}
    </CarouselContext.Provider>
  );
}

export function useCarousel() {
  const context = useContext(CarouselContext);

  if (!context) {
    throw new Error("useCarousel must be used within a CarouselProvider");
  }

  return context;
}
