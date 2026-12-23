import { storyData } from '@/data/story';
import { endings } from '@/data/endings';
import { choicesFor, stateOf } from '@/lib/storyChoices';

/**
 * テストで使う、エンディングとルートを調べるユーティリティ
 */

/**
 * エンディングシーン（選択肢がないシーン）を取得
 */
export function getEndingScenes(): string[] {
  return Object.keys(storyData).filter(
    (key) => storyData[key as keyof typeof storyData].choices.length === 0
  );
}

/**
 * グッドエンドのシーンキーを取得
 */
export function getGoodEndingScenes(): string[] {
  return getEndingScenes().filter((key) => endings[key]?.type === 'good');
}

export interface RouteStep {
  scene: string;
  choiceText: string;
  next: string;
}

interface State {
  scene: string;
  /** 実際に選べる選択肢と、選んだあとの状態 */
  moves: Array<{ step: RouteStep; to: string }>;
}

/**
 * 実際に遊べる道をすべてたどった地図。
 * 前に通った場面によって選択肢が変わるため、「場面＋覚えている選択」ごとに分ける
 */
const START = stateOf(['start']);
const states = (() => {
  const found = new Map<string, State>();
  const queue: string[][] = [['start']];
  for (const path of queue) {
    const key = stateOf(path);
    if (found.has(key)) continue;
    const scene = path[path.length - 1];
    const moves = choicesFor(scene, path).map((choice) => {
      const next = [...path, choice.next];
      queue.push(next);
      return { step: { scene, choiceText: choice.text, next: choice.next }, to: stateOf(next) };
    });
    found.set(key, { scene, moves });
  }
  return found;
})();

/**
 * start から target までの最短ルートを、クリックすべき選択肢の列として返す。
 * 到達不可能な場合は null。
 */
export function getShortestRoute(target: string): RouteStep[] | null {
  const seen = new Set([START]);
  const queue: Array<{ key: string; route: RouteStep[] }> = [{ key: START, route: [] }];
  for (const { key, route } of queue) {
    const { scene, moves } = states.get(key)!;
    if (scene === target) return route;
    for (const { step, to } of moves) {
      if (seen.has(to)) continue;
      seen.add(to);
      queue.push({ key: to, route: [...route, step] });
    }
  }
  return null;
}

/** 各状態から target までの最長の手数（たどり着けないなら -Infinity）。ループがないことが前提 */
function distancesTo(target: string): Map<string, number> {
  const memo = new Map<string, number>();
  const longest = (key: string): number => {
    const known = memo.get(key);
    if (known !== undefined) return known;
    memo.set(key, -Infinity);
    const { scene, moves } = states.get(key)!;
    const best = scene === target ? 0 : Math.max(-Infinity, ...moves.map(({ to }) => longest(to) + 1));
    memo.set(key, best);
    return best;
  };
  longest(START);
  return memo;
}

/** target にたどり着ける選択肢の中から pick で1つずつ選び、ルートを作る */
function buildRoute(
  target: string,
  pick: (moves: State['moves'], distances: Map<string, number>) => State['moves'][number]
): RouteStep[] | null {
  const distances = distancesTo(target);
  if (distances.get(START) === -Infinity) return null;
  const route: RouteStep[] = [];
  let key = START;
  while (states.get(key)!.scene !== target) {
    const open = states.get(key)!.moves.filter(({ to }) => distances.get(to)! >= 0);
    const { step, to } = pick(open, distances);
    route.push(step);
    key = to;
  }
  return route;
}

/**
 * start から target までの「最長ルート」を返す。到達不可能なら null。
 */
export function getLongestRoute(target: string): RouteStep[] | null {
  return buildRoute(target, (moves, distances) =>
    moves.reduce((best, move) => (distances.get(move.to)! > distances.get(best.to)! ? move : best))
  );
}

/**
 * start から target へ到達する「ランダムな」ルートを1本返す（seedで決定的）。
 * 最短とは限らない（回り道を含みうる）。
 */
export function getRandomRoute(target: string, seed: number): RouteStep[] | null {
  // 決定的な擬似乱数（線形合同法）
  let state = (seed * 2654435761) >>> 0;
  const rand = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
  return buildRoute(target, (moves) => moves[Math.floor(rand() * moves.length) % moves.length]);
}

/**
 * 「ストーリー時間が逆行する」エッジを検出する。
 * source の最短深さが target の最短深さより gap 以上大きいエッジは、
 * 物語上あとで到達するはずのシーンから前段のシーンへ戻る合流であり、
 * 文章の整合性（巻き戻り矛盾）を要確認の候補となる。
 */
export function getStoryTimeRegressions(
  minGap: number = 3
): Array<{ from: string; to: string; choiceText: string; gap: number }> {
  // 最短深さ（BFS）
  const depth = new Map<string, number>([['start', 0]]);
  const queue = ['start'];
  while (queue.length > 0) {
    const n = queue.shift()!;
    for (const c of storyData[n as keyof typeof storyData]?.choices ?? []) {
      if (c.next && !depth.has(c.next)) {
        depth.set(c.next, depth.get(n)! + 1);
        queue.push(c.next);
      }
    }
  }
  const out: Array<{ from: string; to: string; choiceText: string; gap: number }> = [];
  for (const [k, scene] of Object.entries(storyData)) {
    for (const c of scene.choices ?? []) {
      if (!c.next) continue;
      const target = storyData[c.next as keyof typeof storyData];
      if (!target || (target.choices?.length ?? 0) === 0) continue; // エンディングは除外
      const ds = depth.get(k);
      const dt = depth.get(c.next);
      if (ds != null && dt != null && ds - dt >= minGap) {
        out.push({ from: k, to: c.next, choiceText: c.text, gap: ds - dt });
      }
    }
  }
  return out.sort((a, b) => b.gap - a.gap);
}
