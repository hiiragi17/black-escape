/**
 * story/*.yaml を検査し、src/data/story.ts と src/data/endings.ts を生成する
 *
 *   npm run story:build   生成する
 *   npm run story:check   検査し、生成済みのファイルが YAML と一致しているかだけを確かめる（CI 用）
 */
import * as fs from 'fs';
import * as path from 'path';
import { LineCounter, parseDocument } from 'yaml';

interface Choice {
  text: string;
  next: string;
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

interface Scene {
  background: string;
  bgm: string;
  text: string;
  choices: Choice[];
  ending?: Ending;
}

const ROOT = path.join(__dirname, '..');
const STORY_DIR = path.join(ROOT, 'story');
const PRESETS_FILE = '_scenes.yaml';
const STORY_OUTPUT = path.join(ROOT, 'src', 'data', 'story.ts');
const ENDINGS_OUTPUT = path.join(ROOT, 'src', 'data', 'endings.ts');
const START = 'start';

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
      checkKeys(where, value, ['title', 'scene', 'text', 'choices', 'ending']);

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
      // 見出しは台本（npm run story:script）で使う。エンディングはエンド名が見出しになる
      if (hasChoices && !isText(value.title)) errors.push(`${where}: title（場面の見出し）が必要です`);
      if (hasEnding && value.title !== undefined) errors.push(`${where}: エンディングに title は要りません`);
      const ending = hasEnding ? loadEnding(where, value.ending) : undefined;

      const choices: Choice[] = [];
      for (const [i, choice] of (Array.isArray(value.choices) ? value.choices : []).entries()) {
        if (!isDict(choice) || !isText(choice.text) || !isText(choice.next)) {
          errors.push(`${where}: ${i + 1}番目の選択肢に text と next が必要です`);
          continue;
        }
        checkKeys(`${where}: ${i + 1}番目の選択肢`, choice, ['text', 'next']);
        choices.push({ text: choice.text, next: choice.next });
      }
      if (choices.length === 1) warnings.push(`${where}: 選択肢が1つだけです`);

      scenes.set(id, {
        // エンド名は ending から本文の末尾に付ける
        text:
          String(value.text ?? '').trimEnd() +
          (ending ? `\n\n【${ENDING_LABELS[ending.type]}：${ending.name}】` : ''),
        background: preset?.background ?? '',
        bgm: preset?.bgm ?? '',
        choices,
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
    }
  }
  if (!scenes.has(START)) {
    errors.push(`最初のシーン「${START}」がありません`);
  } else {
    const reachable = new Set([START]);
    for (const id of reachable) {
      for (const choice of scenes.get(id)?.choices ?? []) reachable.add(choice.next);
    }
    for (const id of scenes.keys()) {
      if (!reachable.has(id)) errors.push(`${places.get(id)}: ${START} からたどり着けません`);
    }
  }
  if (![...scenes.values()].some((scene) => scene.ending)) errors.push('エンディングが1つもありません');
  return scenes;
}

function renderStory(scenes: Map<string, Scene>): string {
  const s = JSON.stringify;
  const body = [...scenes].map(([id, scene]) => {
    const choices = scene.choices.map((c) => `      { "text": ${s(c.text)}, "next": ${s(c.next)} }`);
    return [
      `  ${s(id)}: {`,
      `    "text": ${s(scene.text)},`,
      `    "background": ${s(scene.background)},`,
      `    "bgm": ${s(scene.bgm)},`,
      choices.length > 0 ? `    "choices": [\n${choices.join(',\n')}\n    ]` : '    "choices": []',
      '  },',
    ].join('\n');
  });
  return `// このファイルは自動生成です。直接編集せず、story/*.yaml を直して npm run story:build を実行してください。

interface Choice {
  text: string;
  next: string;
}

interface StoryNode {
  text: string;
  background: string;
  bgm: string;
  choices: Choice[];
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
