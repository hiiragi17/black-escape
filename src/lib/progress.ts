import { useSyncExternalStore } from 'react';
import { storyData } from '@/data/story';

/**
 * ゲームの進行状況。最初のシーンから今のシーンまで、通ったシーン ID を順に持つ
 */
type Path = readonly string[];

/** 最初から始めるリンク先。新しいタブで開いても最初から始まるよう、URL でも伝える */
export const NEW_GAME_URL = '/novel?new=1';

const STORAGE_KEY = 'progress';
const NEW_GAME: Path = ['start'];
const listeners = new Set<() => void>();
// 開いている間はこちらを正とする（保存できない環境でも遊べ、別のタブの進行にも引きずられない）
let path: Path | undefined;

function load(): Path {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    // ストーリーの更新でなくなったシーンが混ざっていたら、最初から始める
    if (
      Array.isArray(saved) &&
      saved[0] === NEW_GAME[0] &&
      saved.every((id) => typeof id === 'string' && Object.hasOwn(storyData, id))
    ) {
      return saved;
    }
  } catch {
    // 読めないときは最初から始める
  }
  return NEW_GAME;
}

const read = () => (path ??= load());

function update(next: Path) {
  path = next;
  try {
    if (next.length > 1) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 保存できなくても続ける
  }
  listeners.forEach((notify) => notify());
}

export const goToScene = (id: string) => update([...read(), id]);
/** 通ってきた順で index 番目（最初は 0）の場面に戻る */
export const goBackTo = (index: number) => update(index > 0 ? read().slice(0, index + 1) : NEW_GAME);
export const goBack = () => goBackTo(read().length - 2);
export const resetProgress = () => update(NEW_GAME);

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

/** 通ったシーン。サーバー側ではまだ分からないので undefined */
export function useProgress(): Path | undefined {
  return useSyncExternalStore(subscribe, read, () => undefined);
}

let saveable: boolean | undefined;

function canSave(): boolean {
  if (saveable !== undefined) return saveable;
  try {
    localStorage.setItem('saveTest', '1');
    localStorage.removeItem('saveTest');
    return (saveable = true);
  } catch {
    return (saveable = false);
  }
}

/** このブラウザで途中経過を保存できるか */
export function useCanSave(): boolean {
  return useSyncExternalStore(subscribe, canSave, () => true);
}

/** 続きから遊べる途中経過があるか（エンディングまで終えたものは除く） */
export function useCanContinue(): boolean {
  const progress = useProgress();
  return !!progress && progress.length > 1 && storyData[progress[progress.length - 1]].choices.length > 0;
}
