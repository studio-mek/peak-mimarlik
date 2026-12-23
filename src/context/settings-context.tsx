"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { SiteSettings } from "@/types";
import { INITIAL_SITE_SETTINGS } from "@/lib/mock-data";
import { getSiteSettings, saveSiteSettings } from "@/lib/data-service";

interface SettingsContextType {
  settings: SiteSettings;
  updateSettings: (newSettings: SiteSettings) => Promise<void>;
  reloadSettings: () => Promise<void>;
  isLoading: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(INITIAL_SITE_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);

  const loadSettings = async () => {
    try {
      const data = await getSiteSettings();
      // Merge with initial settings in case some new keys are missing in older storage
      setSettings({
        ...INITIAL_SITE_SETTINGS,
        ...data,
      });
    } catch (e) {
      console.error("Error loading site settings:", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const updateSettings = async (newSettings: SiteSettings) => {
    setSettings(newSettings);
    await saveSiteSettings(newSettings);
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSettings,
        reloadSettings: loadSettings,
        isLoading,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSiteSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSiteSettings must be used within a SettingsProvider");
  }
  return context;
}
