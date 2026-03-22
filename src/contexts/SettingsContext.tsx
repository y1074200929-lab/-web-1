import React, { createContext, useContext, useState, ReactNode } from 'react';
import { DAILY_TARGETS } from '../constants';

interface UserSettings {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  gender: string;
  weight: number;
  waterTarget: number;
}

interface SettingsContextType {
  settings: UserSettings;
  updateSettings: (newSettings: UserSettings) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const saved = localStorage.getItem('vitality_settings');
      return saved ? JSON.parse(saved) : DAILY_TARGETS;
    } catch (e) {
      return DAILY_TARGETS;
    }
  });

  const updateSettings = (newSettings: UserSettings) => {
    setSettings(newSettings);
    localStorage.setItem('vitality_settings', JSON.stringify(newSettings));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
