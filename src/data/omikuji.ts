/** 部長おみくじ（/omikuji）の中身。story.ts と違って、手で直してよい */
export interface Omikuji {
  luck: '大吉' | '中吉' | '小吉' | '吉' | '末吉' | '凶' | '大凶';
  words: string;
  item: string;
}

export const omikuji: readonly Omikuji[] = [
  { luck: '大吉', words: '今日は帰っていいぞ。今日の分の仕事は、明日の朝8時までな', item: '社員証' },
  { luck: '中吉', words: '昇給だ。残業代を110円から111円にしてやる。感謝しろ', item: '1円玉' },
  { luck: '中吉', words: '残業パン、今日は二つ持っていけ。その分、残れるな', item: '売れ残りの味' },
  { luck: '小吉', words: 'お前の有給、ちゃんと預かってるぞ。灰皿の下で', item: '灰皿' },
  { luck: '吉', words: 'お前もそんな若くないんだなw 正月で一つ老けたんだろ', item: 'アラサー' },
  { luck: '吉', words: '俺の若い頃は、元日も出社して門松に挨拶した', item: '武勇伝' },
  { luck: '末吉', words: '飲み会やるぞ。新年会と、新年会の反省会と、反省会の打ち上げな', item: '自腹のタクシー' },
  { luck: '凶', words: 'ちょっと煙草吸ってくる。戻るまで帰るなよ', item: '煙草' },
  { luck: '大凶', words: '信頼してるから、専務への年賀状、全員分代筆な。字が汚かったら書き直し', item: '筆ペン' },
  { luck: '大凶', words: '家族なんだから、正月も会社に来るだろ？', item: '居留守' },
];
