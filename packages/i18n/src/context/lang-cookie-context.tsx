"use client";

import React, { createContext, useContext } from "react";

export type SetLangCookieAction = (arg: {
  lang: "ar" | "en";
}) => Promise<void>;

const LangCookieContext = createContext<SetLangCookieAction | null>(null);

export function LangCookieProvider({
  children,
  setLangCookieAction,
}: {
  children: React.ReactNode;
  setLangCookieAction: SetLangCookieAction;
}) {
  return (
    <LangCookieContext.Provider value={setLangCookieAction}>
      {children}
    </LangCookieContext.Provider>
  );
}

export function useLangCookieAction(): SetLangCookieAction | null {
  return useContext(LangCookieContext);
}
