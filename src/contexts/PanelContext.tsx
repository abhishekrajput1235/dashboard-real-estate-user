import React, { createContext, useContext, useState, ReactNode } from "react";

type PanelType = "user" | "agent";

interface PanelContextType {
  activePanel: PanelType;
  togglePanel: () => void;
}

const PanelContext = createContext<PanelContextType | undefined>(undefined);

export const PanelProvider = ({ children }: { children: ReactNode }) => {
  const [activePanel, setActivePanel] = useState<PanelType>("user");

  const togglePanel = () => {
    setActivePanel((prev) => (prev === "user" ? "agent" : "user"));
  };

  return (
    <PanelContext.Provider value={{ activePanel, togglePanel }}>
      {children}
    </PanelContext.Provider>
  );
};

export const usePanel = () => {
  const ctx = useContext(PanelContext);
  if (!ctx) throw new Error("usePanel must be used within PanelProvider");
  return ctx;
};
