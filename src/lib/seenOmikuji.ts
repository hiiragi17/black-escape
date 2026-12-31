/** 引いたことのある部長おみくじ。何種類そろったかを数える */
const STORAGE_KEY = 'seenOmikuji';

export function getSeenOmikuji(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

export function saveSeenOmikuji(seen: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seen));
  } catch {
    // 保存できない環境では、開いている間だけ数える
  }
}
