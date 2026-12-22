import { useSyncExternalStore } from 'react';
import { endings } from '@/data/endings';

const STORAGE_KEY = 'seenEndings';
const NONE: readonly string[] = [];
const listeners = new Set<() => void>();
// 保存できない環境でも、開いている間は数えられるようにする
let seen: readonly string[] | undefined;

function load(): readonly string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    // ストーリーの更新でなくなったエンディングは数えない
    if (Array.isArray(saved)) return saved.filter((id) => typeof id === 'string' && Object.hasOwn(endings, id));
  } catch {
    // 読めないときは、まだ見ていないものとする
  }
  return NONE;
}

const read = () => (seen ??= load());

export function markEndingSeen(id: string) {
  // 別のタブで見た分を消さないよう、保存を読み直してから足す
  seen = [...new Set([...load(), ...read(), id])];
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

/** これまでに見たエンディングの ID */
export function useSeenEndings(): readonly string[] {
  return useSyncExternalStore(subscribe, read, () => NONE);
}
