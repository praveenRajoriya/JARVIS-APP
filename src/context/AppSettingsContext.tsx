
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from 'react';

interface AppSettings {
  voiceAssistant: boolean;
  voiceResponse: boolean;
  soundEffects: boolean;
  vibration: boolean;
  darkTheme: boolean;

  setVoiceAssistant: (value: boolean) => void;
  setVoiceResponse: (value: boolean) => void;
  setSoundEffects: (value: boolean) => void;
  setVibration: (value: boolean) => void;
  setDarkTheme: (value: boolean) => void;
}

const AppSettingsContext = createContext<AppSettings | undefined>(
  undefined
);

export function AppSettingsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [voiceAssistant, setVoiceAssistant] = useState(true);
  const [voiceResponse, setVoiceResponse] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);
  const [vibration, setVibration] = useState(true);
  const [darkTheme, setDarkTheme] = useState(true);

  return (
    <AppSettingsContext.Provider
      value={{
        voiceAssistant,
        voiceResponse,
        soundEffects,
        vibration,
        darkTheme,

        setVoiceAssistant,
        setVoiceResponse,
        setSoundEffects,
        setVibration,
        setDarkTheme,
      }}
    >
      {children}
    </AppSettingsContext.Provider>
  );
}

export function useAppSettings() {
  const context = useContext(AppSettingsContext);

  if (!context) {
    throw new Error(
      'useAppSettings must be used inside AppSettingsProvider'
    );
  }

  return context;
}
