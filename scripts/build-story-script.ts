/**
 * story/*.yaml から、ルートごとに通して読める確認用の台本 story-script.html を作る
 *
 *   npm run story:script
 */
import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'yaml';
import { MAX_TRACES } from '../src/lib/maxTraces';

interface Scene {
  title?: string;
  text: string;
  choices?: Array<{ text: string; next: string; if_passed?: string; unless_passed?: string; before_hint?: boolean; after_hint?: boolean }>;
  /** 来た道によって、本文の {来た道} に入る文。最初に当てはまる1つだけ */
  arrival?: Array<{ if_passed?: string; text: string }>;
  /** 通ってきた場面によって、本文の {通ってきた道} に入る文 */
  traces?: Array<{ if_passed: string; unless_passed?: string; text: string }>;
  /** 来た道によって、本文の {締め} に入る文。最初に当てはまる1つだけ */
  closing?: Array<{ if_passed?: string; text: string }>;
  ending?: { type: 'good' | 'bad'; name: string };
}

interface Route {
  key: string;
  mark: string;
  name: string;
  files: string[];
  start: string;
  /** 主な流れの行き着く先 */
  goal: string;
  status: string;
  about: string;
}

const ROUTES: Route[] = [
  { key: 'opening', mark: '冒', name: '冒頭（共通）', files: ['daily'], start: 'start', goal: 'eat_overtime_bread', status: '確認済み', about: 'いつもの会社の一日。ここから3つのルートに分かれる。' },
  { key: 'job', mark: '転', name: '転職ルート', files: ['job'], start: 'job_hunt_start', goal: 'parting_and_cry_then_jobhunt', status: '確認済み', about: '会社を出る話。面接で本当のことを言えるか。後輩を置いていくのか。' },
  { key: 'union', mark: '組', name: '組合ルート', files: ['union'], start: 'union_route', goal: 'company_wide_union', status: '確認済み', about: '社訓を本気で守って会社を追い詰め、全員まとめて脱出する話。' },
  { key: 'lawyer', mark: '弁', name: '弁護士ルート', files: ['lawyer'], start: 'consult_lawyer_first', goal: 'receive_settlement_money', status: '確認済み', about: '会社と争う話。払われなかった分を取り戻す。会社に残って争うのか、どこで終わりにするのか。' },
];

const ROOT = path.join(__dirname, '..');
const OUTPUT = path.join(ROOT, 'story-script.html');

const scenes = new Map<string, Scene>();
const routeOf = new Map<string, Route>();
for (const route of ROUTES) {
  for (const file of route.files) {
    const data = parse(fs.readFileSync(path.join(ROOT, 'story', `${file}.yaml`), 'utf-8')) as Record<string, Scene>;
    for (const [id, scene] of Object.entries(data)) {
      scenes.set(id, scene);
      routeOf.set(id, route);
    }
  }
}

const scene = (id: string): Scene => {
  const found = scenes.get(id);
  if (!found) throw new Error(`場面「${id}」がありません`);
  return found;
};
const nextOf = (id: string) => (scene(id).choices ?? []).map((c) => c.next);

/** 選択肢の条件に使われている場面 */
const remembered = new Set([...scenes.values()].flatMap((s) => (s.choices ?? []).flatMap((c) => [c.if_passed, c.unless_passed])));

/** start から goal まで、同じルートの中だけを通る一番短い道。前に通った場面で出ない選択肢は選ばない */
function mainPath(route: Route): string[] {
  const seen = new Set<string>();
  const queue = [[route.start]];
  for (const path of queue) {
    const id = path[path.length - 1];
    if (id === route.goal) return path;
    const state = [id, ...path.filter((p) => remembered.has(p)).sort()].join(' ');
    if (seen.has(state)) continue;
    seen.add(state);
    for (const c of scene(id).choices ?? []) {
      const shown = !c.before_hint && (!c.if_passed || path.includes(c.if_passed)) && (!c.unless_passed || !path.includes(c.unless_passed));
      if (shown && routeOf.get(c.next) === route) queue.push([...path, c.next]);
    }
  }
  throw new Error(`${route.name}: ${route.start} から ${route.goal} に行けません`);
}

/** 主な流れの順に、分かれ道の先をその場ではさんで並べる */
function readingOrder(route: Route, main: string[]): string[] {
  const order: string[] = [];
  const seen = new Set(main);
  const visit = (id: string) => {
    order.push(id);
    for (const next of nextOf(id)) {
      if (routeOf.get(next) === route && !seen.has(next)) {
        seen.add(next);
        visit(next);
      }
    }
  };
  main.forEach(visit);
  // 他のルートからしか入れない場面
  for (const [id, r] of routeOf) {
    if (r === route && !seen.has(id)) {
      seen.add(id);
      visit(id);
    }
  }
  return order;
}

const esc = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);

const plans = ROUTES.map((route) => {
  const main = mainPath(route);
  return { route, main, order: readingOrder(route, main) };
});
const numbers = new Map<string, string>();
for (const { route, order } of plans) order.forEach((id, i) => numbers.set(id, `${route.mark}${i + 1}`));

const incoming = new Map<string, string[]>();
for (const id of scenes.keys()) {
  for (const next of new Set(nextOf(id))) incoming.set(next, [...(incoming.get(next) ?? []), id]);
}

const titleOf = (id: string) => scene(id).ending?.name ?? scene(id).title ?? id;
const kindOf = (id: string) => scene(id).ending?.type ?? 'scene';
const linkTo = (id: string) => `<a href="#${id}">${numbers.get(id)} ${esc(titleOf(id))}</a>`;
const KIND_LABEL: Record<string, string> = { good: 'グッドエンド', bad: 'バッドエンド' };

/** 前に通った場面によって出る選択肢の、出る条件 */
function condition(choice: NonNullable<Scene['choices']>[number]): string {
  const notes = [
    choice.before_hint ? '最初だけ' : '',
    choice.after_hint ? 'ヒントの出る失敗をしたあと' : '',
    choice.if_passed ? `${linkTo(choice.if_passed)} を通ったときだけ` : '',
    choice.unless_passed ? `${linkTo(choice.unless_passed)} を通っていないときだけ` : '',
  ].filter(Boolean);
  return notes.length ? `<small class="when">${notes.join('・')}</small>` : '';
}

/** 行き先の表示。別のルートへ移るときは、そのルートの名前も出す */
function target(id: string, here: Route): string {
  const kind = kindOf(id);
  const route = routeOf.get(id);
  const notes = [KIND_LABEL[kind], route !== here ? `${route?.name}へ` : ''].filter(Boolean).join('・');
  return `<a class="to ${kind}" href="#${id}"><b>${numbers.get(id)}</b> ${esc(titleOf(id))}${notes ? ` <small>${notes}</small>` : ''}</a>`;
}

function renderMap(route: Route, main: string[]): string {
  const steps = main.map((id, i) => {
    const choices = scene(id).choices ?? [];
    const onward = choices.find((c) => c.next === main[i + 1]);
    const side = choices.filter((c) => c !== onward);
    return `<li class="${kindOf(id)}">
<a class="stop" href="#${id}"><b>${numbers.get(id)}</b> ${esc(titleOf(id))}</a>
${onward ? `<p class="onward">${esc(onward.text)}</p>` : ''}
${side.length ? `<ul>${side.map((c) => `<li>${target(c.next, route)}</li>`).join('')}</ul>` : ''}
</li>`;
  });
  return `<ol class="map">${steps.join('\n')}</ol>`;
}

function renderScene(id: string, route: Route, main: string[]): string {
  const { text, choices = [], arrival = [], traces = [], closing = [], ending } = scene(id);
  const from = incoming.get(id) ?? [];
  const variants = (lines: Array<{ if_passed?: string; unless_passed?: string; text: string }>) =>
    `<ul>${lines
      .map((t) => `<li>${esc(t.text).replace(/\n+/g, '<br>')}<small class="when">${t.if_passed ? `${linkTo(t.if_passed)} を通ったとき` : 'それ以外のとき'}${t.unless_passed ? `（${linkTo(t.unless_passed)} も通ったときは出ない）` : ''}</small></li>`)
      .join('')}</ul>`;
  const marks: Record<string, string> = {
    '{来た道}': `<p>（ここに、来た道に合わせた文が1つ入る。上から見て、最初に当てはまるもの）</p>${variants(arrival)}`,
    '{通ってきた道}': `<p>（ここに、通ってきた場面の文が、上から順に${MAX_TRACES}つまで入る）</p>${variants(traces)}`,
    '{締め}': `<p>（ここに、来た道に合わせた締めの文が1つ入る。上から見て、最初に当てはまるもの）</p>${variants(closing)}`,
  };
  const paragraphs = text
    .trim()
    .split(/\n{2,}/)
    .map((p) => marks[p] ?? `<p>${esc(p).replace(/\n/g, '<br>')}</p>`)
    .join('');
  const label = ending ? KIND_LABEL[ending.type] : main.includes(id) ? '主な流れ' : '分かれ道';
  return `<article id="${id}" class="${kindOf(id)}">
<header><h3><b>${numbers.get(id)}</b> ${esc(titleOf(id))}</h3><span>${label}</span></header>
${from.length ? `<p class="from">ここへ来る前: ${from.map((f) => `<a href="#${f}">${numbers.get(f)} ${esc(titleOf(f))}</a>`).join('、')}</p>` : ''}
<div class="text">${paragraphs}</div>
${choices.length ? `<ul class="choices">${choices.map((c) => `<li><span>${esc(c.text)}</span>${condition(c)}${target(c.next, route)}</li>`).join('')}</ul>` : ''}
</article>`;
}

const sections = plans.map(({ route, main, order }) => {
  const endings = order.filter((id) => scene(id).ending);
  const good = endings.filter((id) => kindOf(id) === 'good').length;
  return `<section id="route-${route.key}" hidden>
<div class="head"><h2>${route.name}</h2><p>${esc(route.about)}</p>
<p class="facts"><strong>${route.status}</strong> 場面 ${order.length - endings.length}・グッドエンド ${good}・バッドエンド ${endings.length - good}</p></div>
<h3 class="part">主な流れ</h3>
${renderMap(route, main)}
<h3 class="part">本文</h3>
${order.map((id) => renderScene(id, route, main)).join('\n')}
</section>`;
});

const html = `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8">
<title>ブラック企業からの脱出 台本</title>
<meta name="claude:search" content="分岐のあるノベルゲームの確認用の台本。ルートごとに、主な流れの図と全場面の本文、選択肢の行き先を番号付きで読める。分岐シナリオの一覧、フローチャート、脚本。">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;700;900&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#1d1520);--ink:light-dark(#2a1f2d,#f3ebf0);--soft:light-dark(#6d5f70,#b9a9bb);--line:light-dark(#ddd3dc,#463849);--plum:light-dark(#3a2540,#3a2540);--dawn:light-dark(#ffb48a,#e8946a);--bad:light-dark(#efe7ee,#33263a)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:76px}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.75 "Zen Kaku Gothic New","Hiragino Sans","Noto Sans JP",sans-serif;overflow-x:clip}
a{color:inherit}a:focus-visible{outline:3px solid var(--dawn);outline-offset:2px}
.top{background:var(--plum);color:#fff;padding:32px max(16px,calc((100% - 760px)/2)) 24px}
h1{font-size:clamp(28px,6vw,40px);line-height:1.2;margin:0 0 10px;font-weight:900;text-wrap:balance}
.top p{margin:0;max-width:40em}
nav{position:sticky;top:0;z-index:1;background:var(--plum);overflow-x:auto;display:flex;padding:0 max(16px,calc((100% - 760px)/2))}
nav a{flex:none;color:#fff;text-decoration:none;padding:14px 14px 10px;border-bottom:4px solid transparent;font-weight:700}
nav a:first-child{margin-left:-14px}nav a[aria-current]{border-color:var(--dawn)}
main{max-width:792px;margin:auto;padding:0 16px 80px}
h2{font-size:30px;line-height:1.2;margin:36px 0 8px;font-weight:900}.head p{margin:4px 0}
.facts{color:var(--soft)}.facts strong{color:var(--ink);background:light-dark(#ffd9c3,#6b3d2a);padding:2px 8px;border-radius:4px;margin-right:6px}
.part{font-size:20px;margin:36px 0 14px}
h3 b,.stop b,.to b,.from a{font-variant-numeric:tabular-nums}
.map{list-style:none;margin:0;padding:0}
.map>li{position:relative;padding:0 0 20px 30px}
.map>li::before{content:"";position:absolute;left:4px;top:7px;width:14px;height:14px;border-radius:50%;background:var(--ink)}
.map>li:not(:last-child)::after{content:"";position:absolute;left:10px;top:21px;bottom:-7px;width:2px;background:var(--ink)}
.map>.good::before{background:var(--dawn)}
.stop{font-weight:700;font-size:17px;text-decoration:none;display:inline-block}.stop:hover,.to:hover{text-decoration:underline}
.onward{margin:2px 0;color:var(--soft)}.onward::before{content:"↓ "}
.map ul,.choices{list-style:none;padding:0;margin:8px 0 0;display:grid;gap:6px}
.to{display:inline-block;text-decoration:none;padding:5px 12px;border:1px solid var(--line);border-radius:6px;line-height:1.5;font-size:15px}
.to.bad{background:var(--bad);border-color:transparent}.to.good{background:var(--dawn);color:#2a1f2d;border-color:transparent}
.to small{font-size:13px;opacity:.85}
article{border-top:2px solid var(--ink);padding:16px 0 36px}
article.bad{background:var(--bad);border:0;border-radius:8px;padding:16px 16px 20px;margin-bottom:36px}
article.good{background:var(--dawn);color:#2a1f2d;border:0;border-radius:8px;padding:16px 16px 20px;margin-bottom:36px}
article header{display:flex;flex-wrap:wrap;gap:2px 12px;align-items:baseline;justify-content:space-between}
article h3{font-size:20px;line-height:1.4;margin:0}article header span{font-size:14px}
article:target h3{text-decoration:underline;text-decoration-thickness:4px;text-decoration-color:var(--dawn);text-underline-offset:5px}
article.good:target h3{text-decoration-color:currentColor}
.from{font-size:14px;margin:4px 0;color:var(--soft)}article.good .from{color:inherit}.from a{display:inline-block}
.text p{margin:12px 0;max-width:38em}
.choices{gap:14px;margin-top:20px}.choices span{display:block;font-weight:700}.choices .to{margin:4px 0 0 14px}
.when{display:block;margin-left:14px;color:var(--soft)}article.good .when{color:inherit}.text li{margin:8px 0}.text .when{margin-left:0}
</style></head><body>
<div class="top"><h1>ブラック企業からの脱出 台本</h1>
<p>場面には「転3」のような番号が付いています。ルートは転職・組合・弁護士の3つで、グッドエンドも1つずつです。直したい所は、番号で教えてください。</p></div>
<nav aria-label="ルート">${ROUTES.map((r) => `<a href="#route-${r.key}">${r.name}</a>`).join('')}</nav>
<main>${sections.join('\n')}</main>
<script>{
const show=()=>{
  const el=document.getElementById(location.hash.slice(1))||document.querySelector('section');
  const sec=el.closest('section');
  for(const s of document.querySelectorAll('section'))s.hidden=s!==sec;
  for(const a of document.querySelectorAll('nav a')){
    if(a.hash==='#'+sec.id){a.setAttribute('aria-current','page');a.scrollIntoView({block:'nearest',inline:'center'})}
    else a.removeAttribute('aria-current');
  }
  if(el===sec)scrollTo(0,0);else el.scrollIntoView();
};
addEventListener('hashchange',show);show();
}</script>
</body></html>
`;

fs.writeFileSync(OUTPUT, html);
console.log(`✅ 台本 story-script.html を作りました（${scenes.size}場面）`);
