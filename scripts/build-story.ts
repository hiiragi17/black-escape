/**
 * story/*.yaml を検査し、src/data/story.ts と src/data/endings.ts を生成する
 *
 *   npm run story:build   生成する
 *   npm run story:check   検査し、生成済みのファイルが YAML と一致しているかだけを確かめる（CI 用）
 */
import * as fs from 'fs';
import * as path from 'path';
import { LineCounter, parseDocument } from 'yaml';
import { MAX_TRACES } from '../src/lib/maxTraces';

interface Choice {
  text: string;
  next: string;
  /** この場面を通ってきたときだけ出す */
  ifPassed?: string;
  /** この場面を通ってきたときは出さない */
  unlessPassed?: string;
  /** ヒントを見る前だけ出す。これを選んだ結末にヒントがある */
  beforeHint?: boolean;
  /** ヒントを見た後だけ出す */
  afterHint?: boolean;
}

interface Ending {
  type: 'good' | 'bad';
  name: string;
  title: string;
  description: string;
  shareText: string;
  emoji: string;
  shareMessage: { icon: string; title: string; subtitle: string; color: string };
}

/** エンディングに足す、通ってきた場面の文。at は本文に差し込む位置（文字数） */
interface Traces {
  at: number;
  lines: Array<{ ifPassed: string; unlessPassed?: string; text: string }>;
}

/** 来た道ごとに変わる文。上から見て、最初に当てはまる1つだけを出す。ifPassed がなければ、いつでも当てはまる */
interface Arrival {
  at: number;
  lines: Array<{ ifPassed?: string; text: string }>;
}

interface Scene {
  retry?: boolean;
  /** 場面の見出し。エンディングにはない */
  title?: string;
  background: string;
  bgm: string;
  text: string;
  choices: Choice[];
  arrival?: Arrival;
  traces?: Traces;
  /** エンディングの締め。文の選び方は arrival と同じ */
  closing?: Arrival;
  ending?: Ending;
}

const ROOT = path.join(__dirname, '..');
const STORY_DIR = path.join(ROOT, 'story');
const PRESETS_FILE = '_scenes.yaml';
const STORY_OUTPUT = path.join(ROOT, 'src', 'data', 'story.ts');
const ENDINGS_OUTPUT = path.join(ROOT, 'src', 'data', 'endings.ts');
const START = 'start';
/** 本文で、通ってきた場面の文（traces）を差し込む所の目印。エンディングのほか、場面でも使える */
const TRACES_MARK = '{通ってきた道}\n\n';
/** 本文で、来た道ごとに変わる文（arrival）を差し込む所の目印 */
const ARRIVAL_MARK = '{来た道}\n\n';
/** エンディングの本文で、来た道ごとに変わる締めの文（closing）を差し込む所の目印 */
const CLOSING_MARK = '{締め}\n\n';
const MARKS = [ARRIVAL_MARK, TRACES_MARK, CLOSING_MARK];
/** 目印を除いた本文。keep だけは残す */
const withoutMarks = (text: string, keep?: string) =>
  MARKS.reduce((t, mark) => (mark === keep ? t : t.replace(mark, '')), text);

const errors: string[] = [];
const warnings: string[] = [];

type Dict = Record<string, unknown>;
const isDict = (v: unknown): v is Dict => typeof v === 'object' && v !== null && !Array.isArray(v);
const isText = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/** 書き間違えた項目名（chioces など）を見つける */
function checkKeys(where: string, value: Dict, allowed: string[]) {
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) {
      errors.push(`${where}: 知らない項目「${key}」（使えるのは ${allowed.join(', ')}）`);
    }
  }
}

/** YAML を読み、最上位の ID ごとに中身とエラー表示用の位置（ファイル:行）を返す */
function readEntries(file: string): Array<{ id: string; value: unknown; where: string }> {
  const lines = new LineCounter();
  const source = fs.readFileSync(path.join(STORY_DIR, file), 'utf-8');
  const doc = parseDocument(source, { lineCounter: lines });
  if (doc.errors.length > 0) {
    for (const e of doc.errors) errors.push(`story/${file}: ${e.message}`);
    return [];
  }
  const data: unknown = doc.toJS();
  if (!isDict(data)) {
    errors.push(`story/${file}: シーン ID を並べた形になっていません`);
    return [];
  }
  const lineOf = new Map<string, number>();
  const contents = doc.contents as unknown as {
    items: Array<{ key: { value: unknown; range: [number, number, number] } }>;
  };
  for (const { key } of contents.items) {
    lineOf.set(String(key.value), lines.linePos(key.range[0]).line);
  }
  return Object.entries(data).map(([id, value]) => ({
    id,
    value,
    where: `story/${file}:${lineOf.get(id)} ${id}`,
  }));
}

function loadPresets(): Map<string, { background: string; bgm: string }> {
  const presets = new Map<string, { background: string; bgm: string }>();
  for (const { id, value, where } of readEntries(PRESETS_FILE)) {
    if (!isDict(value) || !isText(value.background) || !isText(value.bgm)) {
      errors.push(`${where}: background と bgm が必要です`);
      continue;
    }
    checkKeys(where, value, ['background', 'bgm']);
    for (const asset of [value.background, value.bgm]) {
      if (!fs.existsSync(path.join(ROOT, 'public', asset))) {
        errors.push(`${where}: public${asset} がありません`);
      }
    }
    presets.set(id, { background: value.background, bgm: value.bgm });
  }
  return presets;
}

const ENDING_LABELS = { good: 'グッドエンド', bad: 'バッドエンド' };
const ENDING_TEXTS = [
  'name',
  'emoji',
  'page_title',
  'share_text',
  'visitor_title',
  'visitor_subtitle',
  'visitor_color',
] as const;

function loadEnding(where: string, value: unknown): Ending | undefined {
  if (!isDict(value)) {
    errors.push(`${where}: ending に type, ${ENDING_TEXTS.join(', ')}, hashtags が必要です`);
    return undefined;
  }
  const before = errors.length;
  checkKeys(`${where} ending`, value, ['type', ...ENDING_TEXTS, 'description', 'hashtags']);
  if (value.type !== 'good' && value.type !== 'bad') {
    errors.push(`${where} ending: type は good か bad にしてください`);
  }
  for (const key of ENDING_TEXTS) {
    if (!isText(value[key])) errors.push(`${where} ending: ${key} が必要です`);
  }
  if (value.description !== undefined && !isText(value.description)) {
    errors.push(`${where} ending: description が空です（不要なら行ごと消してください）`);
  }
  if (!/^[a-z]+$/.test(String(value.visitor_color))) {
    errors.push(`${where} ending: visitor_color は red, blue などの色名にしてください`);
  }
  const tags = value.hashtags;
  if (!Array.isArray(tags) || tags.length === 0 || !tags.every((t) => isText(t) && !/[#\s]/.test(t))) {
    errors.push(`${where} ending: hashtags は # と空白を除いた言葉の一覧にしてください`);
  }
  if (errors.length > before) return undefined;

  const v = value as Record<(typeof ENDING_TEXTS)[number], string>;
  const shareText = v.share_text.trimEnd();
  return {
    type: value.type as Ending['type'],
    name: v.name,
    title: `${v.page_title} - ブラック企業からの脱出`,
    description: isText(value.description) ? value.description : shareText.replace(/\n/g, ' '),
    shareText: `${shareText}\n\n${(tags as string[]).map((t) => `#${t}`).join(' ')}`,
    emoji: v.emoji,
    shareMessage: {
      icon: v.emoji,
      title: v.visitor_title,
      subtitle: v.visitor_subtitle,
      color: `text-${v.visitor_color}-300`,
    },
  };
}

function loadTraces(where: string, value: unknown, text: string): Traces | undefined {
  const at = text.indexOf(TRACES_MARK);
  if (value === undefined && at < 0) return undefined;
  if (!Array.isArray(value) || value.length === 0 || at < 0) {
    errors.push(`${where}: traces と、本文の「${TRACES_MARK.trim()}」だけの段落は、両方書いてください`);
    return undefined;
  }
  const lines: Traces['lines'] = [];
  for (const [i, line] of value.entries()) {
    if (!isDict(line) || !isText(line.if_passed) || !isText(line.text)) {
      errors.push(`${where}: ${i + 1}番目の traces に if_passed と text が必要です`);
      continue;
    }
    checkKeys(`${where}: ${i + 1}番目の traces`, line, ['if_passed', 'unless_passed', 'text']);
    const { unless_passed: unlessPassed } = line;
    if (unlessPassed !== undefined && !isText(unlessPassed)) {
      errors.push(`${where}: ${i + 1}番目の traces の unless_passed には、シーン ID を1つ書いてください`);
    }
    lines.push({ ifPassed: line.if_passed, ...(isText(unlessPassed) && { unlessPassed }), text: line.text.trimEnd() });
  }
  return { at, lines };
}

/** 来た道ごとに1つだけ出す文（arrival と closing）を読む */
function loadOneOf(
  where: string,
  key: 'arrival' | 'closing',
  mark: string,
  value: unknown,
  text: string
): Arrival | undefined {
  const at = text.indexOf(mark);
  if (value === undefined && at < 0) return undefined;
  if (!Array.isArray(value) || value.length === 0 || at < 0) {
    errors.push(`${where}: ${key} と、本文の「${mark.trim()}」だけの段落は、両方書いてください`);
    return undefined;
  }
  const lines: Arrival['lines'] = [];
  for (const [i, line] of value.entries()) {
    const isLast = i === value.length - 1;
    if (!isDict(line) || !isText(line.text) || !(isText(line.if_passed) || (isLast && line.if_passed === undefined))) {
      errors.push(`${where}: ${i + 1}番目の ${key} に if_passed と text が必要です（if_passed を省けるのは最後の1つだけ）`);
      continue;
    }
    checkKeys(`${where}: ${i + 1}番目の ${key}`, line, ['if_passed', 'text']);
    lines.push({ ...(isText(line.if_passed) && { ifPassed: line.if_passed }), text: line.text.trimEnd() });
  }
  return { at, lines };
}

/**
 * 最初から実際に遊べる道をすべてたどり、どの道でも行き止まりにならないことを確かめる。
 * 選択肢の条件に使う場面を通ったかどうかで、同じ場面でも出る選択肢が変わるので、その組み合わせごとに見る
 */
function checkPaths(scenes: Map<string, Scene>, places: Map<string, string>) {
  const watched = new Set(
    [...scenes.values()].flatMap((s) => [
      ...s.choices.flatMap((c) => [c.ifPassed, c.unlessPassed]),
      ...(s.traces?.lines.flatMap((line) => [line.ifPassed, line.unlessPassed]) ?? []),
      ...[s.arrival, s.closing].flatMap((one) => one?.lines.map((line) => line.ifPassed) ?? []),
    ])
  );
  interface State {
    id: string;
    passed: string[];
    from: State[];
  }
  const states = new Map<string, State>();
  const shown = new Set<Choice>();
  const shownTraces = new Set<string>();
  const shownArrivals = new Set<Arrival['lines'][number]>();
  const enter = (id: string, from?: State) => {
    const passed = [...new Set([...(from?.passed ?? []), ...(watched.has(id) ? [id] : [])])].sort();
    const key = [id, ...passed].join(' ');
    if (!states.has(key)) states.set(key, { id, passed, from: [] });
    if (from) states.get(key)!.from.push(from);
  };
  const report = (state: State, message: string) => {
    const when = state.passed.length > 0 ? `（${state.passed.join(', ')} を通ったとき）` : '';
    errors.push(`${places.get(state.id)}: ${message}${when}`);
  };

  enter(START);
  for (const state of states.values()) {
    const scene = scenes.get(state.id)!;
    if (scene.traces) {
      const lines = scene.traces.lines
        .filter((l) => state.passed.includes(l.ifPassed) && (!l.unlessPassed || !state.passed.includes(l.unlessPassed)))
        .slice(0, MAX_TRACES);
      // 場面の途中では、どれにも当てはまらない道があってよい
      if (lines.length === 0 && scene.ending) report(state, 'traces が1つも出ません');
      lines.forEach((line) => shownTraces.add(line.text));
    }
    for (const key of ['arrival', 'closing'] as const) {
      const one = scene[key];
      if (!one) continue;
      const line = one.lines.find(({ ifPassed }) => !ifPassed || state.passed.includes(ifPassed));
      if (line) shownArrivals.add(line);
      // closing は、どれにも当てはまらない道があってよい
      else if (key === 'arrival') report(state, `${key} が1つも出ません`);
    }
    if (scene.ending) continue;
    const passing = scene.choices.filter(
      (c) =>
        (!c.ifPassed || state.passed.includes(c.ifPassed)) && (!c.unlessPassed || !state.passed.includes(c.unlessPassed))
    );
    // ヒントを見る前と後の、両方を確かめる
    for (const choices of [passing.filter((c) => !c.afterHint), passing.filter((c) => !c.beforeHint)]) {
      if (choices.length === 0) report(state, '選択肢が1つも出ません');
      if (new Set(choices.map((c) => c.text)).size < choices.length) report(state, '同じ文の選択肢が並びます');
      for (const choice of choices) {
        shown.add(choice);
        enter(choice.next, state);
      }
    }
  }

  const reached = new Set([...states.values()].map((s) => s.id));
  for (const [id, scene] of scenes) {
    if (!reached.has(id)) {
      errors.push(`${places.get(id)}: ${START} からたどり着けません`);
      continue;
    }
    for (const choice of scene.choices) {
      if (!shown.has(choice)) errors.push(`${places.get(id)}: 選択肢「${choice.text}」が出る道がありません`);
    }
    for (const { text } of scene.traces?.lines ?? []) {
      if (!shownTraces.has(text)) errors.push(`${places.get(id)}: traces「${text}」が出る道がありません`);
    }
    for (const key of ['arrival', 'closing'] as const) {
      for (const line of scene[key]?.lines ?? []) {
        if (!shownArrivals.has(line)) errors.push(`${places.get(id)}: ${key}「${line.text}」が出る道がありません`);
      }
    }
  }

  // ほかの道からならグッドエンドに行ける場面で、前の選択だけのために行けなくなっていないか
  const hopeful = new Set([...states.values()].filter((s) => scenes.get(s.id)!.ending?.type === 'good'));
  for (const state of hopeful) state.from.forEach((s) => hopeful.add(s));
  const hopefulIds = new Set([...hopeful].map((s) => s.id));
  for (const state of states.values()) {
    if (hopefulIds.has(state.id) && !hopeful.has(state)) report(state, 'グッドエンドに行けなくなります');
  }
}

function loadScenes(): Map<string, Scene> {
  const presets = loadPresets();
  const scenes = new Map<string, Scene>();
  const places = new Map<string, string>();

  const files = fs
    .readdirSync(STORY_DIR)
    .filter((f) => f.endsWith('.yaml') && f !== PRESETS_FILE)
    .sort();

  for (const file of files) {
    for (const { id, value, where } of readEntries(file)) {
      if (!/^\w+$/.test(id)) errors.push(`${where}: シーン ID は英数字と _ だけにしてください`);
      if (places.has(id)) {
        errors.push(`${where}: シーン ID が重複しています（${places.get(id)}）`);
        continue;
      }
      places.set(id, where);

      if (!isDict(value)) {
        errors.push(`${where}: scene と text、それに choices か ending が必要です`);
        continue;
      }
      checkKeys(where, value, ['title', 'scene', 'retry', 'text', 'choices', 'arrival', 'traces', 'closing', 'ending']);

      const preset = presets.get(String(value.scene));
      if (!preset) {
        errors.push(`${where}: scene「${value.scene}」が ${PRESETS_FILE} にありません`);
      }
      if (!isText(value.text)) errors.push(`${where}: text が空です`);
      const hasChoices = Array.isArray(value.choices) && value.choices.length > 0;
      const hasEnding = 'ending' in value;
      if (hasChoices === hasEnding) {
        errors.push(`${where}: choices（選択肢）か ending（エンディング）のどちらか1つが必要です`);
      }
      // 見出しは「途中から選び直す」の一覧と、台本（npm run story:script）で使う。エンディングはエンド名が見出しになる
      if (hasChoices && !isText(value.title)) errors.push(`${where}: title（場面の見出し）が必要です`);
      if (hasEnding && value.title !== undefined) errors.push(`${where}: エンディングに title は要りません`);
      const ending = hasEnding ? loadEnding(where, value.ending) : undefined;

      if (hasChoices && value.closing !== undefined) errors.push(`${where}: closing はエンディングにだけ書けます`);
      const trimmed = String(value.text ?? '').trimEnd();
      // 締めの目印は本文の最後にも書ける
      const source = trimmed.endsWith(CLOSING_MARK.trim()) ? `${trimmed}\n\n` : trimmed;
      // 続けて並ぶ目印は、差し込む位置が同じになる。textFor がこの順に入れるので、本文でも同じ順に書いてもらう
      if (MARKS.some((first, i) => MARKS.slice(i + 1).some((later) => source.includes(later + first)))) {
        errors.push(`${where}: 本文の目印は ${MARKS.map((mark) => mark.trim()).join('、')} の順に書いてください`);
      }
      // 差し込む位置は、ほかの目印を除いた本文で数える
      const arrival = loadOneOf(where, 'arrival', ARRIVAL_MARK, value.arrival, withoutMarks(source, ARRIVAL_MARK));
      const traces = loadTraces(where, value.traces, withoutMarks(source, TRACES_MARK));
      const closing = loadOneOf(where, 'closing', CLOSING_MARK, value.closing, withoutMarks(source, CLOSING_MARK));

      const choices: Choice[] = [];
      for (const [i, choice] of (Array.isArray(value.choices) ? value.choices : []).entries()) {
        if (!isDict(choice) || !isText(choice.text) || !isText(choice.next)) {
          errors.push(`${where}: ${i + 1}番目の選択肢に text と next が必要です`);
          continue;
        }
        checkKeys(`${where}: ${i + 1}番目の選択肢`, choice, ['text', 'next', 'if_passed', 'unless_passed', 'before_hint', 'after_hint']);
        const { if_passed: ifPassed, unless_passed: unlessPassed } = choice;
        if ([ifPassed, unlessPassed].some((v) => v !== undefined && !isText(v))) {
          errors.push(`${where}: ${i + 1}番目の選択肢の if_passed と unless_passed には、シーン ID を1つ書いてください`);
          continue;
        }
        choices.push({
          text: choice.text,
          next: choice.next,
          ...(isText(ifPassed) && { ifPassed }),
          ...(isText(unlessPassed) && { unlessPassed }),
          ...(choice.before_hint === true && { beforeHint: true }),
          ...(choice.after_hint === true && { afterHint: true }),
        });
      }
      if (choices.some((c) => c.beforeHint) !== choices.some((c) => c.afterHint)) {
        errors.push(`${where}: before_hint と after_hint の選択肢は、組にして書いてください`);
      }
      if (choices.length === 1) warnings.push(`${where}: 選択肢が1つだけです`);

      if (value.retry !== undefined && (value.retry !== true || !hasChoices)) {
        errors.push(`${where}: retry は、選択肢のある場面に true だけを書けます`);
      }

      scenes.set(id, {
        title: hasChoices ? String(value.title) : undefined,
        retry: value.retry === true,
        // エンド名は ending から本文の末尾に付ける
        text:
          withoutMarks(source) +
          (ending ? `\n\n【${ENDING_LABELS[ending.type]}：${ending.name}】` : ''),
        background: preset?.background ?? '',
        bgm: preset?.bgm ?? '',
        choices,
        arrival,
        traces,
        closing,
        ending,
      });
    }
  }

  // 読めていないシーンがあると、つながりの検査は的外れなエラーになるので先に直してもらう
  if (errors.length > 0) return scenes;

  // つながりの検査
  for (const [id, scene] of scenes) {
    for (const choice of scene.choices) {
      if (!places.has(choice.next)) {
        errors.push(`${places.get(id)}: 選択肢「${choice.text}」の行き先「${choice.next}」がありません`);
      }
      for (const passed of [choice.ifPassed, choice.unlessPassed]) {
        if (passed && !scenes.has(passed)) {
          errors.push(`${places.get(id)}: 選択肢「${choice.text}」の条件のシーン「${passed}」がありません`);
        }
      }
    }
    for (const { ifPassed, unlessPassed } of scene.traces?.lines ?? []) {
      for (const passed of [ifPassed, unlessPassed]) {
        if (passed && !scenes.has(passed)) {
          errors.push(`${places.get(id)}: traces の条件のシーン「${passed}」がありません`);
        }
      }
    }
    for (const key of ['arrival', 'closing'] as const) {
      for (const { ifPassed } of scene[key]?.lines ?? []) {
        if (ifPassed && !scenes.has(ifPassed)) {
          errors.push(`${places.get(id)}: ${key} の条件のシーン「${ifPassed}」がありません`);
        }
      }
    }
  }
  if (!scenes.has(START)) {
    errors.push(`最初のシーン「${START}」がありません`);
  } else if (errors.length === 0) {
    checkPaths(scenes, places);
  }
  if (![...scenes.values()].some((scene) => scene.ending)) errors.push('エンディングが1つもありません');
  return scenes;
}

function renderStory(scenes: Map<string, Scene>): string {
  const s = JSON.stringify;
  const body = [...scenes].map(([id, scene]) => {
    const choices = scene.choices.map((c) => {
      const conditions = [
        c.ifPassed ? `, "ifPassed": ${s(c.ifPassed)}` : '',
        c.unlessPassed ? `, "unlessPassed": ${s(c.unlessPassed)}` : '',
        c.beforeHint ? ', "beforeHint": true' : '',
        c.afterHint ? ', "afterHint": true' : '',
      ].join('');
      return `      { "text": ${s(c.text)}, "next": ${s(c.next)}${conditions} }`;
    });
    const extras = (['arrival', 'traces', 'closing'] as const).flatMap((key) =>
      scene[key] ? [`    "${key}": ${s(scene[key], null, 2).replace(/\n/g, '\n    ')}`] : []
    );
    const end = extras.length > 0 ? ',' : '';
    return [
      `  ${s(id)}: {`,
      ...(scene.title ? [`    "title": ${s(scene.title)},`] : []),
      ...(scene.retry ? ['    "retry": true,'] : []),
      `    "text": ${s(scene.text)},`,
      `    "background": ${s(scene.background)},`,
      `    "bgm": ${s(scene.bgm)},`,
      choices.length > 0 ? `    "choices": [\n${choices.join(',\n')}\n    ]${end}` : `    "choices": []${end}`,
      ...(extras.length > 0 ? [extras.join(',\n')] : []),
      '  },',
    ].join('\n');
  });
  return `// このファイルは自動生成です。直接編集せず、story/*.yaml を直して npm run story:build を実行してください。

export interface Choice {
  text: string;
  next: string;
  /** この場面を通ってきたときだけ出す */
  ifPassed?: string;
  /** この場面を通ってきたときは出さない */
  unlessPassed?: string;
  /** ヒントを見る前だけ出す */
  beforeHint?: boolean;
  /** ヒントを見た後だけ出す */
  afterHint?: boolean;
}

interface StoryNode {
  /** 場面の見出し。エンディングにはない */
  title?: string;
  /** この場面で失敗した結末から、この場面に戻ってやり直せる */
  retry?: boolean;
  text: string;
  background: string;
  bgm: string;
  choices: Choice[];
  /** 来た道ごとに変わる文。最初に当てはまる1つだけを出す。at は本文に差し込む位置（文字数） */
  arrival?: { at: number; lines: Array<{ ifPassed?: string; text: string }> };
  /** エンディングに足す、通ってきた場面の文。at は本文に差し込む位置（文字数） */
  traces?: { at: number; lines: Array<{ ifPassed: string; unlessPassed?: string; text: string }> };
  /** エンディングの締め。最初に当てはまる1つだけを出す。at は本文に差し込む位置（文字数） */
  closing?: { at: number; lines: Array<{ ifPassed?: string; text: string }> };
}

interface StoryDataType {
  [key: string]: StoryNode;
}

export const storyData: StoryDataType = {
${body.join('\n\n')}
};
`;
}

function renderEndings(scenes: Map<string, Scene>): string {
  const entries = [...scenes].flatMap(([id, { ending }]) =>
    ending ? [`  ${JSON.stringify(id)}: ${JSON.stringify(ending, null, 2).replace(/\n/g, '\n  ')},`] : []
  );
  return `// このファイルは自動生成です。直接編集せず、story/*.yaml を直して npm run story:build を実行してください。
import type { EndingConfig } from './metadata-config';

export interface Ending extends EndingConfig {
  type: 'good' | 'bad';
  name: string;
}

export const endings: Record<string, Ending> = {
${entries.join('\n\n')}
};
`;
}

const scenes = loadScenes();
if (errors.length > 0) {
  console.error(`❌ ストーリーに ${errors.length} 件の問題があります\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

for (const w of warnings) console.warn(`⚠️ ${w}`);

const outputs: Array<[string, string]> = [
  [STORY_OUTPUT, renderStory(scenes)],
  [ENDINGS_OUTPUT, renderEndings(scenes)],
];
const stale = outputs.filter(
  ([file, output]) => !fs.existsSync(file) || fs.readFileSync(file, 'utf-8') !== output
);
const endingCount = [...scenes.values()].filter((v) => v.ending).length;
const summary = `${scenes.size}シーン・${endingCount}エンディング`;

if (process.argv.includes('--check')) {
  if (stale.length > 0) {
    const names = stale.map(([file]) => path.relative(ROOT, file)).join(', ');
    console.error(`❌ ${names} が story/*.yaml と一致しません。npm run story:build を実行してコミットしてください。`);
    process.exit(1);
  }
  console.log(`✅ ストーリーに問題はありません（${summary}）`);
} else {
  for (const [file, output] of stale) fs.writeFileSync(file, output);
  console.log(`✅ ストーリーを生成しました（${summary}）`);
}
