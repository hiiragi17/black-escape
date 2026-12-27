/** 部長おみくじ（/omikuji）の中身。story.ts と違って、手で直してよい */
export interface Omikuji {
  luck: '大吉' | '中吉' | '小吉' | '吉' | '末吉' | '凶' | '大凶' | '年始';
  words: string;
  item?: string;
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

/** 引き直した回数が from に届いたら、部長が口を挟む */
export const redrawRemarks: readonly { from: number; words: string }[] = [
  { from: 2, words: '引き直し？ じゃあお前の仕事もやり直しな' },
  { from: 5, words: 'まだ引くのか。もう22時だぞ。残業代がつくな、おめでとう' },
  { from: 10, words: 'そんなに暇なら、これ今日中な' },
];

/** 「よし殴ろう」を押すたびに、次の展開になる。最後まで行くと最初に戻る */
export const punches: readonly { text: string; luck?: string; words?: string }[] = [
  { text: '嫌な音と共に、部長が崩れ落ちた。', luck: '超大吉', words: '明日から会社に行かなくていい。懲戒解雇だから。' },
  { text: '部長は避けた。昭和の人間は、打たれ慣れている。' },
  { text: '部長が殴り返してきた。', luck: '大凶', words: '労災は出ない。' },
];

/** 1月1日に、ページを開いて最初に引くと必ず出る */
export const newYear: Omikuji = {
  luck: '年始',
  words: 'あけましておめでとう。今年の目標は、残業目標な',
};

/** 凶と大凶をシュレッダーにかけたとき */
export const shreddedRemark = 'それ、原本だぞ';

/** 10種類を全部引いたとき */
export const resignation = {
  text: '部長が、黙って退職届を出した。',
  words: '俺も、そんな若くないんだな',
};

/** 運勢ごとの OGP 画像（public/images/bg/omikuji/）と、シェアする URL の ?luck= に使う名前 */
export const luckSlugs: Readonly<Record<string, string>> = {
  大吉: 'daikichi',
  中吉: 'chukichi',
  小吉: 'shokichi',
  吉: 'kichi',
  末吉: 'suekichi',
  凶: 'kyo',
  大凶: 'daikyo',
  超大吉: 'chodaikichi',
  年始: 'nenshi',
};
