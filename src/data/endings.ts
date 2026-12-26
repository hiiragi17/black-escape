// このファイルは自動生成です。直接編集せず、story/*.yaml を直して npm run story:build を実行してください。
import type { EndingConfig } from './metadata-config';

export interface Ending extends EndingConfig {
  type: 'good' | 'bad';
  name: string;
}

export const endings: Record<string, Ending> = {
  "punch_boss": {
    "type": "bad",
    "name": "衝動的暴行で人生破綻",
    "title": "衝動的暴行で人生破綻 - ブラック企業からの脱出",
    "description": "部長を殴って、懲戒解雇になった。 心は穏やかだった。もう二度と、あの会社に行かなくていいから。",
    "shareText": "部長を殴って、懲戒解雇になった。\n心は穏やかだった。もう二度と、あの会社に行かなくていいから。\n\n#懲戒解雇 #ノベルゲーム",
    "emoji": "💥",
    "shareMessage": {
      "icon": "💥",
      "title": "誰かが部長を殴ってしまいました",
      "subtitle": "履歴に傷はつきましたが、心は穏やかだったそうです",
      "color": "text-red-300"
    }
  },

  "mental_breakdown": {
    "type": "bad",
    "name": "報復で精神を病んで退職",
    "title": "報復で精神を病んで退職 - ブラック企業からの脱出",
    "description": "会社のある駅で、電車を降りられなくなった。 会社の返事は「個人的な問題」だった。",
    "shareText": "会社のある駅で、電車を降りられなくなった。\n会社の返事は「個人的な問題」だった。\n\n#パワハラ #ノベルゲーム",
    "emoji": "🚃",
    "shareMessage": {
      "icon": "🚃",
      "title": "誰かが精神的に追い詰められてしまいました",
      "subtitle": "会社の返事は「個人的な問題」だったそうです",
      "color": "text-purple-300"
    }
  },

  "patience_hired": {
    "type": "bad",
    "name": "忍耐力を買われて",
    "title": "忍耐力を買われて - ブラック企業からの脱出",
    "description": "職務経歴書に「忍耐力」と3行書いた。 それを買ってくれる会社があった。",
    "shareText": "職務経歴書に「忍耐力」と3行書いた。\nそれを買ってくれる会社があった。\n\n#転職の落とし穴 #ノベルゲーム",
    "emoji": "🧱",
    "shareMessage": {
      "icon": "🧱",
      "title": "誰かが、忍耐力を買われました",
      "subtitle": "新しい上司にも、煙草休憩があったそうです",
      "color": "text-gray-300"
    }
  },

  "another_black_company": {
    "type": "bad",
    "name": "窓の明かりの、内側",
    "title": "窓の明かりの、内側 - ブラック企業からの脱出",
    "description": "書面を待たずに、返事をした。 次の会社の窓も、22時に全部明るかった。",
    "shareText": "書面を待たずに、返事をした。\n次の会社の窓も、22時に全部明るかった。\n\n#転職の落とし穴 #ノベルゲーム",
    "emoji": "🏢",
    "shareMessage": {
      "icon": "🏢",
      "title": "誰かが、次の会社に入りました",
      "subtitle": "名札には、前の人の名前が残っていたそうです",
      "color": "text-purple-300"
    }
  },

  "told_junior_to_endure": {
    "type": "bad",
    "name": "「そのうち慣れるよ」",
    "title": "「そのうち慣れるよ」 - ブラック企業からの脱出",
    "description": "励ましたつもりだった。 後輩のノートの1ページ目に、俺の言葉が書いてあった。",
    "shareText": "励ましたつもりだった。\n後輩のノートの1ページ目に、俺の言葉が書いてあった。\n\n#届かなかったSOS #ノベルゲーム",
    "emoji": "📒",
    "shareMessage": {
      "icon": "📒",
      "title": "誰かが、後輩を励ましました",
      "subtitle": "ノートには「そのうち慣れる」と書いてあったそうです",
      "color": "text-purple-300"
    }
  },

  "job_search_burnout": {
    "type": "bad",
    "name": "もう、おかしいと思わない",
    "title": "もう、おかしいと思わない - ブラック企業からの脱出",
    "description": "転職サイトのメールを止めたら、携帯が静かになった。 給与明細は、もう開けない。",
    "shareText": "転職サイトのメールを止めたら、携帯が静かになった。\n給与明細は、もう開けない。\n\n#転職疲れ #ノベルゲーム",
    "emoji": "📭",
    "shareMessage": {
      "icon": "📭",
      "title": "誰かが、転職をあきらめました",
      "subtitle": "部長と一緒に、笑っていたそうです",
      "color": "text-blue-300"
    }
  },

  "interview_complaint": {
    "type": "bad",
    "name": "1時間の演説",
    "title": "1時間の演説 - ブラック企業からの脱出",
    "description": "面接で、今の会社の悪口を1時間話した。 聞いてもらえたのは、そこまでだった。",
    "shareText": "面接で、今の会社の悪口を1時間話した。\n聞いてもらえたのは、そこまでだった。\n\n#面接の落とし穴 #ノベルゲーム",
    "emoji": "🎤",
    "shareMessage": {
      "icon": "🎤",
      "title": "誰かが、面接で語りすぎました",
      "subtitle": "1時間、止まらなかったそうです",
      "color": "text-blue-300"
    }
  },

  "bragged_offer": {
    "type": "bad",
    "name": "言ってやった、その日だけ",
    "title": "言ってやった、その日だけ - ブラック企業からの脱出",
    "description": "部長に内定を自慢した。 気持ちよかったのは、その日だけだった。",
    "shareText": "部長に内定を自慢した。\n気持ちよかったのは、その日だけだった。\n\n#勝ち急ぎ #ノベルゲーム",
    "emoji": "📢",
    "shareMessage": {
      "icon": "📢",
      "title": "誰かが、内定を自慢しました",
      "subtitle": "次の日、内定はなくなったそうです",
      "color": "text-red-300"
    }
  },

  "under_ashtray": {
    "type": "bad",
    "name": "この灰皿の下に",
    "title": "この灰皿の下に - ブラック企業からの脱出",
    "description": "退職届を、煙草の箱に詰めた。 今も灰皿の下にある。",
    "shareText": "退職届を、煙草の箱に詰めた。\n今も灰皿の下にある。\n\n#引き止め #ノベルゲーム",
    "emoji": "🚬",
    "shareMessage": {
      "icon": "🚬",
      "title": "誰かの退職届が、灰皿の下にあります",
      "subtitle": "端から、茶色くなってきたそうです",
      "color": "text-gray-300"
    }
  },

  "resignation_dragged": {
    "type": "bad",
    "name": "日付を書き直した退職届",
    "title": "日付を書き直した退職届 - ブラック企業からの脱出",
    "description": "「後任が決まるまで」と言った。 募集なんて、どこにも出ていなかった。",
    "shareText": "「後任が決まるまで」と言った。\n募集なんて、どこにも出ていなかった。\n\n#引き止め #ノベルゲーム",
    "emoji": "📄",
    "shareMessage": {
      "icon": "📄",
      "title": "誰かが、辞める日を逃しました",
      "subtitle": "退職届の日付は、三度書き直されていたそうです",
      "color": "text-gray-300"
    }
  },

  "apologized_on_knees": {
    "type": "bad",
    "name": "携帯を見せるだけで",
    "title": "携帯を見せるだけで - ブラック企業からの脱出",
    "description": "電話されるのが怖くて、土下座した。 部長は、携帯を見せるだけでよくなった。",
    "shareText": "電話されるのが怖くて、土下座した。\n部長は、携帯を見せるだけでよくなった。\n\n#引き止め #ノベルゲーム",
    "emoji": "🙇",
    "shareMessage": {
      "icon": "🙇",
      "title": "誰かが、土下座しました",
      "subtitle": "部長は、携帯を見せるだけでよくなったそうです",
      "color": "text-purple-300"
    }
  },

  "snatched_phone": {
    "type": "bad",
    "name": "割れた画面",
    "title": "割れた画面 - ブラック企業からの脱出",
    "description": "部長の携帯を奪ったら、画面が割れた。 電話は、一度もかかっていなかった。",
    "shareText": "部長の携帯を奪ったら、画面が割れた。\n電話は、一度もかかっていなかった。\n\n#早まった一手 #ノベルゲーム",
    "emoji": "📱",
    "shareMessage": {
      "icon": "📱",
      "title": "誰かが、携帯を奪いました",
      "subtitle": "画面は割れ、内定は消えたそうです",
      "color": "text-red-300"
    }
  },

  "left_junior_behind": {
    "type": "bad",
    "name": "逃げ切った、ひとりで",
    "title": "逃げ切った、ひとりで - ブラック企業からの脱出",
    "description": "何も聞かずに、後輩と別れた。 会社を辞めたのは、正しい判断だったと今でも思う。",
    "shareText": "何も聞かずに、後輩と別れた。\n会社を辞めたのは、正しい判断だったと今でも思う。\n\n#置いてきたもの #ノベルゲーム",
    "emoji": "🚪",
    "shareMessage": {
      "icon": "🚪",
      "title": "誰かが、ひとりで逃げ切りました",
      "subtitle": "後輩は「俺は大丈夫っす」と言っていたそうです",
      "color": "text-gray-300"
    }
  },

  "parting_and_cry_then_jobhunt": {
    "type": "good",
    "name": "転職成功で新たな人生へ",
    "title": "転職成功で新たな人生へ - ブラック企業からの脱出",
    "description": "先輩らしくするのをやめて、泣いた。 新しい会社へ向かう朝日が、眩しかった。",
    "shareText": "先輩らしくするのをやめて、泣いた。\n新しい会社へ向かう朝日が、眩しかった。\n\n#ブラック企業脱出 #ノベルゲーム",
    "emoji": "🌅",
    "shareMessage": {
      "icon": "🌅",
      "title": "誰かが転職で脱出しました",
      "subtitle": "後輩も、次の会社が決まったそうです",
      "color": "text-green-300"
    }
  },

  "health_breakdown": {
    "type": "bad",
    "name": "過労で体調崩して強制退職",
    "title": "過労で体調崩して強制退職 - ブラック企業からの脱出",
    "description": "過労で倒れて、病院にいる。 部長からの電話は、資料の場所を聞くためのものだった。",
    "shareText": "過労で倒れて、病院にいる。\n部長からの電話は、資料の場所を聞くためのものだった。\n\n#過労 #ノベルゲーム",
    "emoji": "🏥",
    "shareMessage": {
      "icon": "🏥",
      "title": "誰かが過労で倒れてしまいました",
      "subtitle": "会社は、次の日も8時に始まったそうです",
      "color": "text-red-300"
    }
  },

  "receive_settlement_money": {
    "type": "good",
    "name": "13ページ目",
    "title": "13ページ目 - ブラック企業からの脱出",
    "description": "合意書を13枚にして返した。 部長は読まずに判を押し、翌朝から禁煙で歌っている。",
    "shareText": "合意書を13枚にして返した。\n部長は読まずに判を押し、翌朝から禁煙で歌っている。\n\n#弁護士 #ノベルゲーム",
    "emoji": "⚖️",
    "shareMessage": {
      "icon": "⚖️",
      "title": "誰かが、働いた分を取り戻しました",
      "subtitle": "後輩も、退職届を出したそうです",
      "color": "text-blue-300"
    }
  },

  "incompetent_lawyer": {
    "type": "bad",
    "name": "即日解決",
    "title": "即日解決 - ブラック企業からの脱出",
    "description": "その日のうちに、解決した。 手元に残ったのは、2万円と少しだった。",
    "shareText": "その日のうちに、解決した。\n手元に残ったのは、2万円と少しだった。\n\n#弁護士選び #ノベルゲーム",
    "emoji": "💸",
    "shareMessage": {
      "icon": "💸",
      "title": "誰かが、即日で解決しました",
      "subtitle": "手元に残ったのは、2万円と少しだったそうです",
      "color": "text-yellow-300"
    }
  },

  "lawyer_initial_consultation_bad": {
    "type": "bad",
    "name": "話せば分かる、と言われて",
    "title": "話せば分かる、と言われて - ブラック企業からの脱出",
    "description": "いちばん立派な事務所を選んだ。 そこは、うちの会社の顧問だった。",
    "shareText": "いちばん立派な事務所を選んだ。\nそこは、うちの会社の顧問だった。\n\n#専門外 #ノベルゲーム",
    "emoji": "☎️",
    "shareMessage": {
      "icon": "☎️",
      "title": "誰かの相談が、会社に伝わってしまいました",
      "subtitle": "その事務所は、会社の顧問だったそうです",
      "color": "text-orange-300"
    }
  },

  "lawyer_refuses_case": {
    "type": "bad",
    "name": "テープだらけの相談室",
    "title": "テープだらけの相談室 - ブラック企業からの脱出",
    "description": "会社の間取りを、床にテープで再現した。 「あとで、剥がしてもらえますか」",
    "shareText": "会社の間取りを、床にテープで再現した。\n「あとで、剥がしてもらえますか」\n\n#言えなかったこと #ノベルゲーム",
    "emoji": "🤐",
    "shareMessage": {
      "icon": "🤐",
      "title": "誰かが、相談室にテープを貼って帰りました",
      "subtitle": "部長の席だけ、丁寧に貼ってあったそうです",
      "color": "text-gray-300"
    }
  },

  "lawyer_white_days": {
    "type": "bad",
    "name": "白い日",
    "title": "白い日 - ブラック企業からの脱出",
    "description": "「この日は、定時で帰っていますね」 いた。その日も、いた。なのに、言えるものがない。",
    "shareText": "「この日は、定時で帰っていますね」\nいた。その日も、いた。なのに、言えるものがない。\n\n#白い日 #ノベルゲーム",
    "emoji": "📅",
    "shareMessage": {
      "icon": "📅",
      "title": "誰かが、記録がそろう前に請求しました",
      "subtitle": "カレンダーには、白い日がいくつもあったそうです",
      "color": "text-yellow-300"
    }
  },

  "deleted_mail": {
    "type": "bad",
    "name": "消えた包み紙",
    "title": "消えた包み紙 - ブラック企業からの脱出",
    "description": "もうひと月書き足してから、持っていくつもりだった。 その朝、引き出しは空になっていた。",
    "shareText": "もうひと月書き足してから、持っていくつもりだった。\nその朝、引き出しは空になっていた。\n\n#弁護士 #ノベルゲーム",
    "emoji": "🍞",
    "shareMessage": {
      "icon": "🍞",
      "title": "誰かの、命じられた証拠が捨てられました",
      "subtitle": "パンの包み紙に書いていたそうです",
      "color": "text-blue-300"
    }
  },

  "empty_desk": {
    "type": "bad",
    "name": "何もない机",
    "title": "何もない机 - ブラック企業からの脱出",
    "description": "何も置かれていない机で、17時を待った。 三週目の朝、手帳に字が書けなかった。",
    "shareText": "何も置かれていない机で、17時を待った。\n三週目の朝、手帳に字が書けなかった。\n\n#弁護士 #ノベルゲーム",
    "emoji": "🪑",
    "shareMessage": {
      "icon": "🪑",
      "title": "誰かが、何もない机で17時を待ちました",
      "subtitle": "「続けられません」と言うのが、やっとだったそうです",
      "color": "text-blue-300"
    }
  },

  "client_lawyer_conflict": {
    "type": "bad",
    "name": "足した1本",
    "title": "足した1本 - ブラック企業からの脱出",
    "description": "同期の手帳に、黙って1本足した。 手帳は、全部まとめて信用できないことになった。",
    "shareText": "同期の手帳に、黙って1本足した。\n手帳は、全部まとめて信用できないことになった。\n\n#正の字 #ノベルゲーム",
    "emoji": "✏️",
    "shareMessage": {
      "icon": "✏️",
      "title": "誰かが、正の字を1本足しました",
      "subtitle": "同期は、それから手帳を開かないそうです",
      "color": "text-red-300"
    }
  },

  "intimidation_success": {
    "type": "bad",
    "name": "期限を過ぎていく夜",
    "title": "期限を過ぎていく夜 - ブラック企業からの脱出",
    "description": "「大人になったなあ」と、部長が肩を叩いた。 消せない写真が、携帯の中に残っている。",
    "shareText": "「大人になったなあ」と、部長が肩を叩いた。\n消せない写真が、携帯の中に残っている。\n\n#取り下げ #ノベルゲーム",
    "emoji": "📱",
    "shareMessage": {
      "icon": "📱",
      "title": "誰かが、請求を取り下げました",
      "subtitle": "時計の前の写真は、まだ消せないそうです",
      "color": "text-purple-300"
    }
  },

  "lawyer_negotiation_breakdown": {
    "type": "bad",
    "name": "怒鳴ったのは、一度だけ",
    "title": "怒鳴ったのは、一度だけ - ブラック企業からの脱出",
    "description": "言いたかったことが、全部出た。 「ほら、こういう奴なんですよ」と部長は言った。",
    "shareText": "言いたかったことが、全部出た。\n「ほら、こういう奴なんですよ」と部長は言った。\n\n#一度だけ #ノベルゲーム",
    "emoji": "💢",
    "shareMessage": {
      "icon": "💢",
      "title": "誰かが、一度だけ怒鳴りました",
      "subtitle": "会社の書面には、その一度だけが残ったそうです",
      "color": "text-red-300"
    }
  },

  "quick_low_settlement": {
    "type": "bad",
    "name": "一晩、500円",
    "title": "一晩、500円 - ブラック企業からの脱出",
    "description": "会社に残った夜の数で、30万円を割ってみた。 一晩、500円に届かなかった。",
    "shareText": "会社に残った夜の数で、30万円を割ってみた。\n一晩、500円に届かなかった。\n\n#早すぎる和解 #ノベルゲーム",
    "emoji": "🪙",
    "shareMessage": {
      "icon": "🪙",
      "title": "誰かが、30万円で終わらせました",
      "subtitle": "一晩あたり、500円に届かなかったそうです",
      "color": "text-yellow-300"
    }
  },

  "tribunal_early_reply": {
    "type": "bad",
    "name": "返事が早い",
    "title": "返事が早い - ブラック企業からの脱出",
    "description": "呼ばれていないのに「おう」と言った。 30万円で、名前を書いた。",
    "shareText": "呼ばれていないのに「おう」と言った。\n30万円で、名前を書いた。\n\n#早すぎる和解 #ノベルゲーム",
    "emoji": "🙋",
    "shareMessage": {
      "icon": "🙋",
      "title": "誰かが、30万円で終わらせました",
      "subtitle": "呼ばれる前に、返事をしたそうです",
      "color": "text-yellow-300"
    }
  },

  "rushed_signature": {
    "type": "bad",
    "name": "急いだ署名",
    "title": "急いだ署名 - ブラック企業からの脱出",
    "description": "今日署名すると、返事をした。 振り込まれたのは、話し合った額の半分にも届かなかった。",
    "shareText": "今日署名すると、返事をした。\n振り込まれたのは、話し合った額の半分にも届かなかった。\n\n#契約書 #ノベルゲーム",
    "emoji": "🖊️",
    "shareMessage": {
      "icon": "🖊️",
      "title": "誰かが、署名を急ぎました",
      "subtitle": "弁護士の声は、静かだったそうです",
      "color": "text-blue-300"
    }
  },

  "unfair_contract_terms": {
    "type": "bad",
    "name": "11ページ目の一文",
    "title": "11ページ目の一文 - ブラック企業からの脱出",
    "description": "お金は、約束どおり振り込まれた。 内定の次に届いたのは、取り消しの連絡だった。",
    "shareText": "お金は、約束どおり振り込まれた。\n内定の次に届いたのは、取り消しの連絡だった。\n\n#契約書 #ノベルゲーム",
    "emoji": "📄",
    "shareMessage": {
      "icon": "📄",
      "title": "誰かが、11ページ目の一文に縛られました",
      "subtitle": "会社を辞めた後も、続いていたそうです",
      "color": "text-blue-300"
    }
  },

  "judgment_too_late": {
    "type": "bad",
    "name": "勝訴、払う相手なし",
    "title": "勝訴、払う相手なし - ブラック企業からの脱出",
    "description": "全額が、認められた。 会社が潰れたと聞いたのは、その3日後だった。",
    "shareText": "全額が、認められた。\n会社が潰れたと聞いたのは、その3日後だった。\n\n#勝訴 #ノベルゲーム",
    "emoji": "🏚️",
    "shareMessage": {
      "icon": "🏚️",
      "title": "誰かが、裁判に勝ちました",
      "subtitle": "3日後、会社はなくなったそうです",
      "color": "text-gray-300"
    }
  },

  "company_wide_union": {
    "type": "good",
    "name": "全員まとめて脱出",
    "title": "全員まとめて脱出 - ブラック企業からの脱出",
    "description": "朝礼で、20人分の退職届を読み上げた。 今週の土曜は、三人で海へ行く。",
    "shareText": "朝礼で、20人分の退職届を読み上げた。\n今週の土曜は、三人で海へ行く。\n\n#ブラック企業脱出 #ノベルゲーム",
    "emoji": "✊",
    "shareMessage": {
      "icon": "✊",
      "title": "誰かが、全員まとめて脱出しました",
      "subtitle": "部長は、一人で社訓を唱えているそうです",
      "color": "text-orange-300"
    }
  },

  "union_info_leak": {
    "type": "bad",
    "name": "情報漏洩で組合が潰される",
    "title": "情報漏洩で組合が潰される - ブラック企業からの脱出",
    "description": "「組合、作るんだって？ 俺も入れてくれよw」 翌週、三人は別々の場所に異動になった。",
    "shareText": "「組合、作るんだって？ 俺も入れてくれよw」\n翌週、三人は別々の場所に異動になった。\n\n#組合潰し #ノベルゲーム",
    "emoji": "📦",
    "shareMessage": {
      "icon": "📦",
      "title": "誰かの組合計画が漏れてしまいました",
      "subtitle": "三人は、別々の場所に異動になったそうです",
      "color": "text-yellow-300"
    }
  },

  "union_solo_failure": {
    "type": "bad",
    "name": "一人で抱え込み組合が成立せず空回り",
    "title": "一人で抱え込み組合が成立せず空回り - ブラック企業からの脱出",
    "description": "二人を巻き込みたくなくて、一人で会社に行った。 「他に、そうおっしゃる方は」",
    "shareText": "二人を巻き込みたくなくて、一人で会社に行った。\n「他に、そうおっしゃる方は」\n\n#抱え込み #ノベルゲーム",
    "emoji": "🚪",
    "shareMessage": {
      "icon": "🚪",
      "title": "誰かが、一人で組合を作ろうとしました",
      "subtitle": "仲間は、すぐ隣の部屋にいたそうです",
      "color": "text-yellow-300"
    }
  },

  "union_crushed_early": {
    "type": "bad",
    "name": "会社に先手を打たれて組合潰される",
    "title": "会社に先手を打たれて組合潰される - ブラック企業からの脱出",
    "description": "専務は、最後まで話を聞いてくれた。 その日の夕方、部長に三人とも呼ばれた。",
    "shareText": "専務は、最後まで話を聞いてくれた。\nその日の夕方、部長に三人とも呼ばれた。\n\n#相談相手 #ノベルゲーム",
    "emoji": "🤝",
    "shareMessage": {
      "icon": "🤝",
      "title": "誰かが、相談する相手を間違えました",
      "subtitle": "専務は今も、すまなそうに笑うそうです",
      "color": "text-red-300"
    }
  },

  "informal_group_failure": {
    "type": "bad",
    "name": "名前を言えなかった組合",
    "title": "名前を言えなかった組合 - ブラック企業からの脱出",
    "description": "「どなたの、ご相談ですか」 後ろにいる二人の名前を、言えなかった。",
    "shareText": "「どなたの、ご相談ですか」\n後ろにいる二人の名前を、言えなかった。\n\n#名前のない組合 #ノベルゲーム",
    "emoji": "📓",
    "shareMessage": {
      "icon": "📓",
      "title": "誰かが、仲間の名前を言えませんでした",
      "subtitle": "家族会議は、もう開かれていないそうです",
      "color": "text-gray-300"
    }
  },

  "union_legal_mistake": {
    "type": "bad",
    "name": "法的知識不足で組合活動失敗",
    "title": "法的知識不足で組合活動失敗 - ブラック企業からの脱出",
    "description": "読まずに、署名した。 表題を読んだのは、帰りの電車だった。",
    "shareText": "読まずに、署名した。\n表題を読んだのは、帰りの電車だった。\n\n#準備不足 #ノベルゲーム",
    "emoji": "🖊️",
    "shareMessage": {
      "icon": "🖊️",
      "title": "誰かが、読まずに署名してしまいました",
      "subtitle": "表題を読んだのは、帰りの電車だったそうです",
      "color": "text-blue-300"
    }
  },

  "union_dissolution": {
    "type": "bad",
    "name": "会社の圧力に屈して組合解散",
    "title": "会社の圧力に屈して組合解散 - ブラック企業からの脱出",
    "description": "「賢明なご判断です」と人事部長は言った。 次の日、資料の束は前より厚くなっていた。",
    "shareText": "「賢明なご判断です」と人事部長は言った。\n次の日、資料の束は前より厚くなっていた。\n\n#組合解散 #ノベルゲーム",
    "emoji": "🥖",
    "shareMessage": {
      "icon": "🥖",
      "title": "誰かの組合が解散しました",
      "subtitle": "仕事は、前より増えたそうです",
      "color": "text-purple-300"
    }
  },

  "violent_confrontation": {
    "type": "bad",
    "name": "暴力沙汰で解雇",
    "title": "暴力沙汰で解雇 - ブラック企業からの脱出",
    "description": "後輩を守りたくて、人事部長につかみかかった。 「俺のせいで、すみません」と届いた。",
    "shareText": "後輩を守りたくて、人事部長につかみかかった。\n「俺のせいで、すみません」と届いた。\n\n#守りたかった #ノベルゲーム",
    "emoji": "🍵",
    "shareMessage": {
      "icon": "🍵",
      "title": "誰かが、人事部長につかみかかりました",
      "subtitle": "後輩は「俺のせいで」と謝っていたそうです",
      "color": "text-red-300"
    }
  },

  "union_split": {
    "type": "bad",
    "name": "組合分裂で孤立無援",
    "title": "組合分裂で孤立無援 - ブラック企業からの脱出",
    "description": "「悪いな」と同期は言った。 引き止めてほしかったのだと、後で気づいた。",
    "shareText": "「悪いな」と同期は言った。\n引き止めてほしかったのだと、後で気づいた。\n\n#ひとりの組合 #ノベルゲーム",
    "emoji": "🪑",
    "shareMessage": {
      "icon": "🪑",
      "title": "誰かの組合が、一人になりました",
      "subtitle": "引き止める言葉を、言えなかったそうです",
      "color": "text-blue-300"
    }
  },

  "union_internal_conflict": {
    "type": "bad",
    "name": "内部対立で組合崩壊",
    "title": "内部対立で組合崩壊 - ブラック企業からの脱出",
    "description": "「今の言い方、部長にそっくりだぞ」 次の集まりには、誰も来なかった。",
    "shareText": "「今の言い方、部長にそっくりだぞ」\n次の集まりには、誰も来なかった。\n\n#内部対立 #ノベルゲーム",
    "emoji": "🪞",
    "shareMessage": {
      "icon": "🪞",
      "title": "誰かの組合が、内側から壊れました",
      "subtitle": "言い方が、部長にそっくりだったそうです",
      "color": "text-orange-300"
    }
  },

  "weak_union_settlement": {
    "type": "bad",
    "name": "不利な和解で組合の威信失墜",
    "title": "不利な和解で組合の威信失墜 - ブラック企業からの脱出",
    "description": "5万円で終わりにした。 翌月の給料は、また元の額だった。",
    "shareText": "5万円で終わりにした。\n翌月の給料は、また元の額だった。\n\n#早すぎる和解 #ノベルゲーム",
    "emoji": "💴",
    "shareMessage": {
      "icon": "💴",
      "title": "誰かが、5万円で終わりにしました",
      "subtitle": "翌月の給料は、また元の額だったそうです",
      "color": "text-gray-300"
    }
  },

  "union_verbal_promise": {
    "type": "bad",
    "name": "口約束の分割払い",
    "title": "口約束の分割払い - ブラック企業からの脱出",
    "description": "「分割のお約束？　書類は、ありますか」 振り込まれたのは、一回だけだった。",
    "shareText": "「分割のお約束？　書類は、ありますか」\n振り込まれたのは、一回だけだった。\n\n#口約束 #ノベルゲーム",
    "emoji": "🤐",
    "shareMessage": {
      "icon": "🤐",
      "title": "誰かが、口約束を信じました",
      "subtitle": "振り込まれたのは、一回だけだったそうです",
      "color": "text-gray-300"
    }
  },

  "evidence_backfire": {
    "type": "bad",
    "name": "切り札の使い方を間違える",
    "title": "切り札の使い方を間違える - ブラック企業からの脱出",
    "description": "正しいことで、会社を脅してしまった。 「こちらも、録音しています」",
    "shareText": "正しいことで、会社を脅してしまった。\n「こちらも、録音しています」\n\n#切り札 #ノベルゲーム",
    "emoji": "🎙️",
    "shareMessage": {
      "icon": "🎙️",
      "title": "誰かが、切り札の使い方を間違えました",
      "subtitle": "会社のほうも、録音していたそうです",
      "color": "text-yellow-300"
    }
  },

  "premature_expansion": {
    "type": "bad",
    "name": "拙速な拡大で管理職の反撃",
    "title": "拙速な拡大で管理職の反撃 - ブラック企業からの脱出",
    "description": "「お前も、あいつらの仲間か？」「違います」 怖いのも、俺だけではなかった。",
    "shareText": "「お前も、あいつらの仲間か？」「違います」\n怖いのも、俺だけではなかった。\n\n#急ぎすぎ #ノベルゲーム",
    "emoji": "📧",
    "shareMessage": {
      "icon": "📧",
      "title": "誰かが、急ぎすぎてしまいました",
      "subtitle": "会社の人たちは、目を合わせなくなったそうです",
      "color": "text-red-300"
    }
  },

  "union_six_strike": {
    "type": "bad",
    "name": "六人のストライキ",
    "title": "六人のストライキ - ブラック企業からの脱出",
    "description": "月曜の朝、六人は席に着かなかった。 机を見ていた人たちに、理由は聞かなかった。",
    "shareText": "月曜の朝、六人は席に着かなかった。\n机を見ていた人たちに、理由は聞かなかった。\n\n#六人だけ #ノベルゲーム",
    "emoji": "🪧",
    "shareMessage": {
      "icon": "🪧",
      "title": "誰かが、六人で仕事を止めました",
      "subtitle": "六人分の仕事は、残った人に回されたそうです",
      "color": "text-orange-300"
    }
  },

  "small_union_success": {
    "type": "bad",
    "name": "三人だけの明細",
    "title": "三人だけの明細 - ブラック企業からの脱出",
    "description": "正しい明細をもらえるのは、三人だけになった。 22時、違う部署の新人が、一人でパンを食べていた。",
    "shareText": "正しい明細をもらえるのは、三人だけになった。\n22時、違う部署の新人が、一人でパンを食べていた。\n\n#三人だけの勝利 #ノベルゲーム",
    "emoji": "💡",
    "shareMessage": {
      "icon": "💡",
      "title": "誰かが、三人だけで助かりました",
      "subtitle": "22時のフロアには、まだ明かりがついていたそうです",
      "color": "text-green-300"
    }
  },

  "union_bargaining_breakdown": {
    "type": "bad",
    "name": "話し合いの席を失う",
    "title": "話し合いの席を失う - ブラック企業からの脱出",
    "description": "次の話し合いの日は、いつまでも決まらなかった。 「組合ごっこ、もう終わり？w」",
    "shareText": "次の話し合いの日は、いつまでも決まらなかった。\n「組合ごっこ、もう終わり？w」\n\n#交渉決裂 #ノベルゲーム",
    "emoji": "🗓️",
    "shareMessage": {
      "icon": "🗓️",
      "title": "誰かが、話し合いの席を失いました",
      "subtitle": "次の話し合いの日は、まだ決まっていないそうです",
      "color": "text-orange-300"
    }
  },

  "union_poster_reform": {
    "type": "bad",
    "name": "貼り紙だけの改革",
    "title": "貼り紙だけの改革 - ブラック企業からの脱出",
    "description": "「残業禁止」の貼り紙が出た。 17時に打刻をして、全員が席に戻った。",
    "shareText": "「残業禁止」の貼り紙が出た。\n17時に打刻をして、全員が席に戻った。\n\n#貼り紙 #ノベルゲーム",
    "emoji": "📋",
    "shareMessage": {
      "icon": "📋",
      "title": "誰かの会社に、貼り紙が出ました",
      "subtitle": "17時に打刻をして、みんな席に戻ったそうです",
      "color": "text-gray-300"
    }
  },

  "evidence_discovered": {
    "type": "bad",
    "name": "証拠集めがバレて退職勧告",
    "title": "証拠集めがバレて退職勧告 - ブラック企業からの脱出",
    "description": "「会社の情報ですよね」 自分の残業がどう書かれているのか、知りたかっただけだった。",
    "shareText": "「会社の情報ですよね」\n自分の残業がどう書かれているのか、知りたかっただけだった。\n\n#証拠集め #ノベルゲーム",
    "emoji": "📱",
    "shareMessage": {
      "icon": "📱",
      "title": "誰かの証拠集めが、会社に知られました",
      "subtitle": "勤怠表を、写していただけだそうです",
      "color": "text-cyan-300"
    }
  },
};
