import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Howl } from 'howler';

interface SoundContextType {
  isMuted: boolean;
  toggleMute: () => void;
  playSfx: (type: 'click' | 'success' | 'error' | 'notif') => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMuted, setIsMuted] = useState(() => {
    const saved = localStorage.getItem('sound_muted');
    return saved === 'true';
  });

  const [sounds, setSounds] = useState<Record<string, Howl>>({});

  useEffect(() => {
    // Background music placeholder (low volume loop)
    const bgMusic = new Howl({
      src: ['https://assets.mixkit.co/music/preview/mixkit-financial-growth-762.mp3'],
      loop: true,
      volume: 0.2,
      html5: true,
    });

    const clickSfx = new Howl({ src: ['https://assets.mixkit.co/sfx/preview/mixkit-modern-technology-select-3115.mp3'], volume: 0.5 });
    const successSfx = new Howl({ src: ['https://assets.mixkit.co/sfx/preview/mixkit-winning-chime-2064.mp3'], volume: 0.5 });
    const errorSfx = new Howl({ src: ['https://assets.mixkit.co/sfx/preview/mixkit-wrong-answer-fail-notification-946.mp3'], volume: 0.5 });
    const notifSfx = new Howl({ src: ['https://assets.mixkit.co/sfx/preview/mixkit-software-interface-start-2574.mp3'], volume: 0.5 });

    setSounds({
      bg: bgMusic,
      click: clickSfx,
      success: successSfx,
      error: errorSfx,
      notif: notifSfx,
    });

    if (!isMuted) {
      bgMusic.play();
    }

    return () => {
      bgMusic.stop();
    };
  }, []);

  useEffect(() => {
    if (sounds.bg) {
      if (isMuted) {
        sounds.bg.mute(true);
      } else {
        sounds.bg.mute(false);
        if (!sounds.bg.playing()) sounds.bg.play();
      }
    }
  }, [isMuted, sounds]);

  const toggleMute = () => {
    const newVal = !isMuted;
    setIsMuted(newVal);
    localStorage.setItem('sound_muted', String(newVal));
  };

  const playSfx = useCallback((type: 'click' | 'success' | 'error' | 'notif') => {
    if (isMuted) return;
    sounds[type]?.play();
  }, [isMuted, sounds]);

  return (
    <SoundContext.Provider value={{ isMuted, toggleMute, playSfx }}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => {
  const context = useContext(SoundContext);
  if (!context) throw new Error('useSound must be used within a SoundProvider');
  return context;
};