'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface AudioSettings {
  bgmEnabled: boolean;
  bgmVolume: number;
}

interface AudioContextType {
  settings: AudioSettings;
  setBgmEnabled: (enabled: boolean) => void;
  setBgmVolume: (volume: number) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AudioSettings>({
    bgmEnabled: true,
    bgmVolume: 0.5,
  });

  // ローカルストレージから設定を読み込み
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('audioSettings') ?? '{}');
      // localStorage は SSR で読めないため、マウント後に一度だけ取り込む
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSettings((prev) => ({ ...prev, ...saved }));
    } catch {
      // 読めないときは初期設定のまま続ける
    }
  }, []);

  // 設定変更時にローカルストレージに保存
  useEffect(() => {
    try {
      localStorage.setItem('audioSettings', JSON.stringify(settings));
    } catch {
      // 保存できなくても続ける
    }
  }, [settings]);

  const setBgmEnabled = (enabled: boolean) => {
    setSettings(prev => ({ ...prev, bgmEnabled: enabled }));
  };

  const setBgmVolume = (volume: number) => {
    setSettings(prev => ({ ...prev, bgmVolume: volume }));
  };

  return (
    <AudioContext.Provider value={{
      settings,
      setBgmEnabled,
      setBgmVolume,
    }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}