"use client";

import { Section, Topic } from "@workspace/types";
import React, { createContext, useContext } from "react";

const SectionContext = createContext<Section | null | undefined>(undefined);

const TopicContext = createContext<Topic | null | undefined>(undefined);

export function SectionProvider({
  section,
  children,
}: {
  section?: Section | null;
  children: React.ReactNode;
}) {
  return (
    <SectionContext.Provider value={section ?? null}>
      {children}
    </SectionContext.Provider>
  );
}

export function TopicProvider({
  topic,
  children,
}: {
  topic?: Topic | null;
  children: React.ReactNode;
}) {
  return (
    <TopicContext.Provider value={topic ?? null}>
      {children}
    </TopicContext.Provider>
  );
}

export function useSectionContext() {
  return useContext(SectionContext);
}

export function useTopicContext() {
  return useContext(TopicContext);
}
