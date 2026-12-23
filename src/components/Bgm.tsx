import { useEffect, useRef } from "react";
import { useAudio } from "@/components/AudioComponents";

// 再生を許可してもらえる操作（スマホのタップは pointerup / click で許可される）
const UNLOCK_EVENTS = ['pointerup', 'click', 'keydown'] as const;

export function Bgm({ src }: { src: string }) {
  const { settings: { bgmEnabled, bgmVolume } } = useAudio();
  // iOS では再生の許可が Audio ごとに要るため、曲が変わっても同じものを使い続ける
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 曲を止めずに音量だけ変える
  useEffect(() => {
    audioRef.current ??= new Audio();
    audioRef.current.volume = bgmVolume;
  }, [bgmVolume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !bgmEnabled) return;

    audio.loop = true;
    if (audio.getAttribute('src') !== src) audio.src = src;

    const stopWaiting = () => UNLOCK_EVENTS.forEach((e) => window.removeEventListener(e, play));
    let active = true;
    const play = () => {
      audio.play().then(stopWaiting, (error: DOMException) => {
        if (!active || error.name === 'AbortError') return;
        if (error.name === 'NotAllowedError') {
          // ページを直接開いたときは自動再生が止められるので、最初の操作で鳴らし直す
          UNLOCK_EVENTS.forEach((e) => window.addEventListener(e, play));
        } else {
          stopWaiting();
          console.error("BGM再生エラー:", error);
        }
      });
    };
    play();

    return () => {
      active = false;
      stopWaiting();
      audio.pause();
    };
  }, [src, bgmEnabled]);

  return null;
}
