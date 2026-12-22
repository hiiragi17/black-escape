import { endings } from './endings';

export interface EndingConfig {
  // メタデータ用
  title: string;
  description: string;

  // Xシェア用
  shareText: string;
  emoji: string;

  // UI表示用
  shareMessage: {
    icon: string;
    title: string;
    subtitle: string;
    color: string;
  };
}

// デフォルト設定
export const defaultConfig: EndingConfig = {
  title: 'ブラック企業からの脱出 - 選択型ノベルゲーム',
  description: '残業地獄から脱出せよ！転職、労働組合、弁護士...あなたはどの道を選ぶ？リアルなブラック企業体験ゲーム🎮',
  shareText: 'ブラック企業からの脱出に挑戦中！🔥\n残業地獄から脱出できるかな？\nあなたも挑戦してみて！',
  emoji: '🎮',
  shareMessage: {
    icon: '🎮',
    title: '誰かがブラック企業脱出に挑戦中！',
    subtitle: 'どんな結末を迎えるのでしょうか？',
    color: 'text-blue-300'
  }
};

// ヘルパー関数
export function getEndingConfig(endingId?: string): EndingConfig {
  if (!endingId) return defaultConfig;
  return endings[endingId] || defaultConfig;
}

export function getEndingMetadata(endingId?: string) {
  return getEndingConfig(endingId);
}

// 全エンディング一覧
const idsOf = (type: 'good' | 'bad') => Object.keys(endings).filter((id) => endings[id].type === type);

export const allEndings = {
  good: idsOf('good'),
  bad: idsOf('bad'),
};
