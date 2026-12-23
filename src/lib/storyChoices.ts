import { storyData, type Choice } from '@/data/story';

type Path = readonly string[];

/** その場面で出す選択肢。通ってきた場面によって出るもの・出ないものがある */
export function choicesFor(scene: string, path: Path): Choice[] {
  return storyData[scene].choices.filter(
    ({ ifPassed, unlessPassed }) =>
      (!ifPassed || path.includes(ifPassed)) && (!unlessPassed || !path.includes(unlessPassed))
  );
}

/** 通ったかどうかで、後の選択肢が変わる場面 */
const remembered = new Set(
  Object.values(storyData).flatMap(({ choices }) => choices.flatMap((c) => [c.ifPassed, c.unlessPassed]))
);

/** 今の場面と、覚えている選択。これが同じなら、この先に出る選択肢も同じになる */
export const stateOf = (path: Path) =>
  [path[path.length - 1], ...new Set(path.filter((id) => remembered.has(id)).sort())].join(' ');
