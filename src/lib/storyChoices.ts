import { storyData, type Choice } from '@/data/story';
import { MAX_TRACES } from '@/lib/maxTraces';

type Path = readonly string[];

/** その場面で出す選択肢。通ってきた場面によって出るもの・出ないものがある */
export function choicesFor(scene: string, path: Path): Choice[] {
  return storyData[scene].choices.filter(
    ({ ifPassed, unlessPassed }) =>
      (!ifPassed || path.includes(ifPassed)) && (!unlessPassed || !path.includes(unlessPassed))
  );
}

/** その場面の本文。エンディングによっては、通ってきた場面の文が加わる */
export function textFor(scene: string, path: Path): string {
  const { text, traces } = storyData[scene];
  if (!traces) return text;
  const lines = traces.lines.filter((line) => path.includes(line.ifPassed)).slice(0, MAX_TRACES);
  return text.slice(0, traces.at) + lines.map((line) => `${line.text}\n\n`).join('') + text.slice(traces.at);
}

/** 通ったかどうかで、後の選択肢が変わる場面 */
const remembered = new Set(
  Object.values(storyData).flatMap(({ choices }) => choices.flatMap((c) => [c.ifPassed, c.unlessPassed]))
);

/** 今の場面と、覚えている選択。これが同じなら、この先に出る選択肢も同じになる */
export const stateOf = (path: Path) =>
  [path[path.length - 1], ...new Set(path.filter((id) => remembered.has(id)).sort())].join(' ');
