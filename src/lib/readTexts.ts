/**
 * 最後まで出したことのある本文。同じ文をもう一度読むときに、文字送りを省くために使う。
 * 場面ではなく文で覚えるので、来た道で文が変わった場面や、書き直した場面は、読んでいないものとして扱う
 */
const STORAGE_KEY = 'readTexts';
// 保存できない環境でも、開いている間は覚えておく
let known: Set<string> | undefined;

/** 本文を短い目印にする（FNV-1a） */
function keyOf(text: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193);
  return (hash >>> 0).toString(36);
}

function load(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (Array.isArray(saved)) return saved.filter((key) => typeof key === 'string');
  } catch {
    // 読めないときは、まだ読んでいないものとする
  }
  return [];
}

const read = () => (known ??= new Set(load()));

export const isTextRead = (text: string) => read().has(keyOf(text));

export function markTextRead(text: string) {
  if (isTextRead(text)) return;
  // 別のタブで読んだ分を消さないよう、保存を読み直してから足す
  known = new Set([...load(), ...read(), keyOf(text)]);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...known]));
  } catch {
    // 保存できなくても続ける
  }
}
