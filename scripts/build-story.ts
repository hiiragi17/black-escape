/**
 * story/*.yaml を検査し、src/data/story.ts を生成する
 *
 *   npm run story:build   生成する
 *   npm run story:check   検査し、story.ts が YAML と一致しているかだけを確かめる（CI 用）
 */
import * as fs from 'fs';
import * as path from 'path';
import { LineCounter, parseDocument } from 'yaml';

interface Choice {
  text: string;
  next: string;
}

interface Scene {
  background: string;
  bgm: string;
  text: string;
  choices: Choice[];
}

const ROOT = path.join(__dirname, '..');
const STORY_DIR = path.join(ROOT, 'story');
const PRESETS_FILE = '_scenes.yaml';
const OUTPUT = path.join(ROOT, 'src', 'data', 'story.ts');
const START = 'start';

const errors: string[] = [];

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
        errors.push(`${where}: scene, text, choices が必要です`);
        continue;
      }
      checkKeys(where, value, ['scene', 'text', 'choices']);

      const preset = presets.get(String(value.scene));
      if (!preset) {
        errors.push(`${where}: scene「${value.scene}」が ${PRESETS_FILE} にありません`);
      }
      if (!isText(value.text)) errors.push(`${where}: text が空です`);
      if (!Array.isArray(value.choices)) {
        errors.push(`${where}: choices が必要です（エンディングは choices: []）`);
      }

      const choices: Choice[] = [];
      for (const [i, choice] of (Array.isArray(value.choices) ? value.choices : []).entries()) {
        if (!isDict(choice) || !isText(choice.text) || !isText(choice.next)) {
          errors.push(`${where}: ${i + 1}番目の選択肢に text と next が必要です`);
          continue;
        }
        checkKeys(`${where}: ${i + 1}番目の選択肢`, choice, ['text', 'next']);
        choices.push({ text: choice.text, next: choice.next });
      }

      scenes.set(id, {
        text: String(value.text ?? '').trimEnd(),
        background: preset?.background ?? '',
        bgm: preset?.bgm ?? '',
        choices,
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
  return scenes;
}

function render(scenes: Map<string, Scene>): string {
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

const scenes = loadScenes();
if (errors.length > 0) {
  console.error(`❌ ストーリーに ${errors.length} 件の問題があります\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

const output = render(scenes);
const current = fs.existsSync(OUTPUT) ? fs.readFileSync(OUTPUT, 'utf-8') : '';
const endings = [...scenes.values()].filter((v) => v.choices.length === 0).length;

if (process.argv.includes('--check')) {
  if (current !== output) {
    console.error('❌ src/data/story.ts が story/*.yaml と一致しません。npm run story:build を実行してコミットしてください。');
    process.exit(1);
  }
  console.log(`✅ ストーリーに問題はありません（${scenes.size}シーン・${endings}エンディング）`);
} else {
  if (current !== output) fs.writeFileSync(OUTPUT, output);
  console.log(`✅ src/data/story.ts を生成しました（${scenes.size}シーン・${endings}エンディング）`);
}
