import { useSyncExternalStore } from 'react';

export const TEXT_SPEEDS = [
  { id: 'slow', label: 'ゆっくり', interval: 70 },
  { id: 'normal', label: 'ふつう', interval: 40 },
  { id: 'fast', label: 'はやい', interval: 15 },
  { id: 'instant', label: '一括表示', interval: 0 },
] as const;

export type TextSpeed = (typeof TEXT_SPEEDS)[number]['id'];

const STORAGE_KEY = 'textSpeed';
const DEFAULT_SPEED: TextSpeed = 'normal';
const listeners = new Set<() => void>();
// localStorage が使えない環境でも、開いている間は選んだ速度を保つ
let fallback: TextSpeed = DEFAULT_SPEED;

function read(): TextSpeed {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return TEXT_SPEEDS.find((s) => s.id === saved)?.id ?? DEFAULT_SPEED;
  } catch {
    return fallback;
  }
}

export function setTextSpeed(speed: TextSpeed) {
  fallback = speed;
  try {
    localStorage.setItem(STORAGE_KEY, speed);
  } catch {
    // 保存できなくても続ける
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener('storage', notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener('storage', notify);
  };
}

export function useTextSpeed(): TextSpeed {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_SPEED);
}
