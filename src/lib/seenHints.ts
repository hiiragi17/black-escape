import { useSyncExternalStore } from 'react';
import { storyData } from '@/data/story';

/** 失敗してヒントを見た場面。その場面では、次から当たりの選択肢が出る */
const STORAGE_KEY = 'seenHints';
const NONE: readonly string[] = [];
const listeners = new Set<() => void>();
// 保存できない環境でも、開いている間は覚えておく
let seen: readonly string[] | undefined;

function load(): readonly string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (Array.isArray(saved)) return saved.filter((id): id is string => typeof id === 'string');
  } catch {
    // 読めないときは、まだ見ていないものとする
  }
  return NONE;
}

const read = () => (seen ??= load());

/** 通ってきた道の最後が、ヒントの出る失敗なら、その場面を覚える */
export function markHintSeen(path: readonly string[]) {
  const [from, reached] = path.slice(-2);
  if (!reached || !storyData[from]?.choices.some((c) => c.beforeHint && c.next === reached)) return;
  seen = [...new Set([...load(), ...read(), from])];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seen));
  } catch {
    // 保存できなくても続ける
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

export function useSeenHints(): readonly string[] {
  return useSyncExternalStore(subscribe, read, () => NONE);
}
