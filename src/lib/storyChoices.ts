import { storyData, type Choice } from '@/data/story';
import { MAX_TRACES } from '@/lib/maxTraces';

type Path = readonly string[];

const matches = (path: Path) => ({ ifPassed, unlessPassed }: { ifPassed?: string; unlessPassed?: string }) =>
  (!ifPassed || path.includes(ifPassed)) && (!unlessPassed || !path.includes(unlessPassed));

/** ヒントを見ると当たりが出る場面のすべて */
export const hintScenes: readonly string[] = Object.entries(storyData)
  .filter(([, { choices }]) => choices.some((c) => c.afterHint))
  .map(([id]) => id);

/**
 * その場面で出す選択肢。通ってきた場面や、前に見たヒントによって出るもの・出ないものがある。
 * hints を省くと、ヒントを全部見たものとして扱う
 */
export function choicesFor(scene: string, path: Path, hints: readonly string[] = hintScenes): Choice[] {
  const hinted = hints.includes(scene);
  return storyData[scene].choices
    .filter(matches(path))
    .filter((c) => !(c.beforeHint && hinted) && !(c.afterHint && !hinted));
}

/** その場面の本文。場面によっては、来た道や通ってきた場面に合わせた文が加わる */
export function textFor(scene: string, path: Path): string {
  const { text, arrival, traces, closing } = storyData[scene];
  // 位置は差し込む前の本文で数えているので、後ろから入れる。位置が同じときに順番が崩れないよう、ここでも後ろから並べる
  const inserts = [
    { at: closing?.at ?? 0, lines: closing?.lines.filter(matches(path)).slice(0, 1) },
    { at: traces?.at ?? 0, lines: traces?.lines.filter(matches(path)).slice(0, MAX_TRACES) },
    { at: arrival?.at ?? 0, lines: arrival?.lines.filter(matches(path)).slice(0, 1) },
  ];
  const full = inserts
    .sort((a, b) => b.at - a.at)
    .reduce((t, { at, lines = [] }) => t.slice(0, at) + lines.map((l) => `${l.text}\n\n`).join('') + t.slice(at), text);
  // 段落の間の空き行は画面に出さず、改行だけにする
  return full.replace(/\n{2,}/g, '\n');
}

/** 通ったかどうかで、後の選択肢が変わる場面 */
const remembered = new Set(
  Object.values(storyData).flatMap(({ choices }) => choices.flatMap((c) => [c.ifPassed, c.unlessPassed]))
);

/** 今の場面と、覚えている選択。これが同じなら、この先に出る選択肢も同じになる */
export const stateOf = (path: Path) =>
  [path[path.length - 1], ...new Set(path.filter((id) => remembered.has(id)).sort())].join(' ');
