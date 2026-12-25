// このファイルは自動生成です。直接編集せず、story/*.yaml を直して npm run story:build を実行してください。
import type { EndingConfig } from './metadata-config';

export interface Ending extends EndingConfig {
  type: 'good' | 'bad';
  name: string;
}

export const endings: Record<string, Ending> = {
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

  "work_alone_suffer": {
    "type": "bad",
    "name": "過労で限界に達する",
    "title": "過労で限界に達する - ブラック企業からの脱出",
    "description": "朝までかけて、一人で資料を仕上げた。 「ああ、これな。急ぎじゃなくなったわ」",
    "shareText": "朝までかけて、一人で資料を仕上げた。\n「ああ、これな。急ぎじゃなくなったわ」\n\n#孤独な戦い #ノベルゲーム",
    "emoji": "🌙",
    "shareMessage": {
      "icon": "🌙",
      "title": "誰かが一人で抱え込んでしまいました",
      "subtitle": "朝までかけた資料は、急ぎではなくなったそうです",
      "color": "text-gray-300"
    }
  },

  "thirty_minutes_condition": {
    "type": "bad",
    "name": "後輩を見捨てる",
    "title": "後輩を見捨てる - ブラック企業からの脱出",
    "description": "「30分だけなら」と言ったら、連れていかれたのは後輩だった。 俺が行きます、とは言えなかった。",
    "shareText": "「30分だけなら」と言ったら、連れていかれたのは後輩だった。\n俺が行きます、とは言えなかった。\n\n#後輩 #ノベルゲーム",
    "emoji": "🚪",
    "shareMessage": {
      "icon": "🚪",
      "title": "誰かが後輩を見捨ててしまいました",
      "subtitle": "週明け、後輩は会社に来なかったそうです",
      "color": "text-purple-300"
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
    "description": "退職届を、そっと置いた。 今も灰皿の下にある。",
    "shareText": "退職届を、そっと置いた。\n今も灰皿の下にある。\n\n#引き止め #ノベルゲーム",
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

  "receive_settlement_money": {
    "type": "good",
    "name": "弁護士による和解成功",
    "title": "弁護士による和解成功 - ブラック企業からの脱出",
    "description": "見たことのない数字が、振り込まれた。 あの夜も働いていたことが、ようやく本当のことになった。",
    "shareText": "見たことのない数字が、振り込まれた。\nあの夜も働いていたことが、ようやく本当のことになった。\n\n#弁護士 #ノベルゲーム",
    "emoji": "⚖️",
    "shareMessage": {
      "icon": "⚖️",
      "title": "誰かが、働いた分を取り戻しました",
      "subtitle": "後輩も、手帳を書き始めたそうです",
      "color": "text-blue-300"
    }
  },

  "incompetent_lawyer": {
    "type": "bad",
    "name": "払えたのは、それだけだった",
    "title": "払えたのは、それだけだった - ブラック企業からの脱出",
    "description": "安いから選んだのではない。 それしか、払えなかった。",
    "shareText": "安いから選んだのではない。\nそれしか、払えなかった。\n\n#弁護士選び #ノベルゲーム",
    "emoji": "💸",
    "shareMessage": {
      "icon": "💸",
      "title": "誰かが、いちばん安い事務所を選びました",
      "subtitle": "手元に残ったのは、2万円と少しだったそうです",
      "color": "text-yellow-300"
    }
  },

  "lawyer_initial_consultation_bad": {
    "type": "bad",
    "name": "話せば分かる、と言われて",
    "title": "話せば分かる、と言われて - ブラック企業からの脱出",
    "description": "「会社に電話しておきました。部長さん、いい方じゃないですか」 まだ、何も集めていなかった。",
    "shareText": "「会社に電話しておきました。部長さん、いい方じゃないですか」\nまだ、何も集めていなかった。\n\n#専門外 #ノベルゲーム",
    "emoji": "☎️",
    "shareMessage": {
      "icon": "☎️",
      "title": "誰かの相談が、会社に伝わってしまいました",
      "subtitle": "部長は、すぐ後ろに立っていたそうです",
      "color": "text-orange-300"
    }
  },

  "lawyer_refuses_case": {
    "type": "bad",
    "name": "大したことじゃないんですが",
    "title": "大したことじゃないんですが - ブラック企業からの脱出",
    "description": "「大したことじゃないんですが」 話しながら、なぜか部長をかばっていた。",
    "shareText": "「大したことじゃないんですが」\n話しながら、なぜか部長をかばっていた。\n\n#言えなかったこと #ノベルゲーム",
    "emoji": "🤐",
    "shareMessage": {
      "icon": "🤐",
      "title": "誰かが、つらいと言えませんでした",
      "subtitle": "話しながら、部長をかばっていたそうです",
      "color": "text-gray-300"
    }
  },

  "client_lawyer_conflict": {
    "type": "bad",
    "name": "怒る相手を間違えた",
    "title": "怒る相手を間違えた - ブラック企業からの脱出",
    "description": "部長には、一度も言えなかった。 味方になってくれた人に、全部ぶつけた。",
    "shareText": "部長には、一度も言えなかった。\n味方になってくれた人に、全部ぶつけた。\n\n#ぶつける相手 #ノベルゲーム",
    "emoji": "✉️",
    "shareMessage": {
      "icon": "✉️",
      "title": "誰かが、怒る相手を間違えました",
      "subtitle": "集めた記録は、封筒で戻ってきたそうです",
      "color": "text-red-300"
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

  "intimidation_success": {
    "type": "bad",
    "name": "期限を過ぎていく夜",
    "title": "期限を過ぎていく夜 - ブラック企業からの脱出",
    "description": "「大人になったなあ」と、部長が肩を叩いた。 捨てられない手帳が、引き出しの奥にある。",
    "shareText": "「大人になったなあ」と、部長が肩を叩いた。\n捨てられない手帳が、引き出しの奥にある。\n\n#取り下げ #ノベルゲーム",
    "emoji": "📓",
    "shareMessage": {
      "icon": "📓",
      "title": "誰かが、請求を取り下げました",
      "subtitle": "時刻を書いた手帳は、まだ捨てられないそうです",
      "color": "text-purple-300"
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

  "deleted_mail": {
    "type": "bad",
    "name": "消えたメール",
    "title": "消えたメール - ブラック企業からの脱出",
    "description": "もうひと月書き足してから、持っていくつもりだった。 その朝、会社のメールは空になっていた。",
    "shareText": "もうひと月書き足してから、持っていくつもりだった。\nその朝、会社のメールは空になっていた。\n\n#弁護士 #ノベルゲーム",
    "emoji": "📭",
    "shareMessage": {
      "icon": "📭",
      "title": "誰かの、命じられた証拠が消えました",
      "subtitle": "もうひと月、待ったそうです",
      "color": "text-blue-300"
    }
  },

  "empty_desk": {
    "type": "bad",
    "name": "何もない机",
    "title": "何もない机 - ブラック企業からの脱出",
    "description": "何も置かれていない机に、座り続けた。 三週目の朝、手帳に字が書けなかった。",
    "shareText": "何も置かれていない机に、座り続けた。\n三週目の朝、手帳に字が書けなかった。\n\n#弁護士 #ノベルゲーム",
    "emoji": "🪑",
    "shareMessage": {
      "icon": "🪑",
      "title": "誰かが、何もない机に座り続けました",
      "subtitle": "「続けられません」と言うのが、やっとだったそうです",
      "color": "text-blue-300"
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

  "moderate_improvement_ending": {
    "type": "bad",
    "name": "記録の上では、もう誰もいない",
    "title": "記録の上では、もう誰もいない - ブラック企業からの脱出",
    "description": "20時に打刻をして、22時まで働く。 「きちんと、改善されていますね」",
    "shareText": "20時に打刻をして、22時まで働く。\n「きちんと、改善されていますね」\n\n#打刻 #ノベルゲーム",
    "emoji": "🕗",
    "shareMessage": {
      "icon": "🕗",
      "title": "誰かが、20時に打刻をしました",
      "subtitle": "そのあと、席に戻ったそうです",
      "color": "text-orange-300"
    }
  },

  "transfer_regret": {
    "type": "bad",
    "name": "一つずつ、条件を消していく",
    "title": "一つずつ、条件を消していく - ブラック企業からの脱出",
    "description": "土日休み。残業なし。残業代、全額支給。 家賃の日が近づくたびに、条件を消していった。",
    "shareText": "土日休み。残業なし。残業代、全額支給。\n家賃の日が近づくたびに、条件を消していった。\n\n#次を決めずに #ノベルゲーム",
    "emoji": "☑️",
    "shareMessage": {
      "icon": "☑️",
      "title": "誰かが、次を決めずに辞めました",
      "subtitle": "次の会社も、8時から20時までだそうです",
      "color": "text-blue-300"
    }
  },

  "evidence_discovered": {
    "type": "bad",
    "name": "証拠集めがバレて退職勧告",
    "title": "証拠集めがバレて退職勧告 - ブラック企業からの脱出",
    "description": "「会社の情報ですよね」 自分が何時まで働いたか、知ろうとしただけだった。",
    "shareText": "「会社の情報ですよね」\n自分が何時まで働いたか、知ろうとしただけだった。\n\n#証拠集め #ノベルゲーム",
    "emoji": "📱",
    "shareMessage": {
      "icon": "📱",
      "title": "誰かの証拠集めが、会社に知られました",
      "subtitle": "自分の働いた時間を、写していただけだそうです",
      "color": "text-cyan-300"
    }
  },

  "company_wide_union": {
    "type": "good",
    "name": "労働組合で会社改革成功",
    "title": "労働組合で会社改革成功 - ブラック企業からの脱出",
    "description": "17時に、後輩が「お先に失礼します」と席を立った。 今週の土曜は、休みだ。",
    "shareText": "17時に、後輩が「お先に失礼します」と席を立った。\n今週の土曜は、休みだ。\n\n#労働組合 #ノベルゲーム",
    "emoji": "✊",
    "shareMessage": {
      "icon": "✊",
      "title": "誰かが労働組合で会社を変えました",
      "subtitle": "土曜は三人で、海へ行くそうです",
      "color": "text-orange-300"
    }
  },

  "union_solo_failure": {
    "type": "bad",
    "name": "一人で抱え込み組合が成立せず空回り",
    "title": "一人で抱え込み組合が成立せず空回り - ブラック企業からの脱出",
    "description": "二人を巻き込みたくなくて、一人で会社に行った。 「それは、あなた一人のご意見ですか」",
    "shareText": "二人を巻き込みたくなくて、一人で会社に行った。\n「それは、あなた一人のご意見ですか」\n\n#抱え込み #ノベルゲーム",
    "emoji": "🚪",
    "shareMessage": {
      "icon": "🚪",
      "title": "誰かが、一人で組合を作ろうとしました",
      "subtitle": "仲間は、すぐ隣の部屋にいたそうです",
      "color": "text-yellow-300"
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

  "union_legal_mistake": {
    "type": "bad",
    "name": "法的知識不足で組合活動失敗",
    "title": "法的知識不足で組合活動失敗 - ブラック企業からの脱出",
    "description": "「全部で、おいくらですか」 答えられないまま、読まずに署名した。",
    "shareText": "「全部で、おいくらですか」\n答えられないまま、読まずに署名した。\n\n#準備不足 #ノベルゲーム",
    "emoji": "🖊️",
    "shareMessage": {
      "icon": "🖊️",
      "title": "誰かが、読まずに署名してしまいました",
      "subtitle": "小さな字に気づいたのは、帰りの電車だったそうです",
      "color": "text-blue-300"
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
      "subtitle": "日曜のファミレスには、もう誰も来ないそうです",
      "color": "text-gray-300"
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

  "union_split": {
    "type": "bad",
    "name": "組合分裂で孤立無援",
    "title": "組合分裂で孤立無援 - ブラック企業からの脱出",
    "description": "「無理に付き合わせて、悪かった」 引き止めてほしかったのだと、後で気づいた。",
    "shareText": "「無理に付き合わせて、悪かった」\n引き止めてほしかったのだと、後で気づいた。\n\n#ひとりの組合 #ノベルゲーム",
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
    "description": "「分割で、全額お支払いします」 振り込まれたのは、一回だけだった。",
    "shareText": "「分割で、全額お支払いします」\n振り込まれたのは、一回だけだった。\n\n#口約束 #ノベルゲーム",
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
    "description": "「これ、ネットに流しますよ」 「こちらも、録音しています」",
    "shareText": "「これ、ネットに流しますよ」\n「こちらも、録音しています」\n\n#切り札 #ノベルゲーム",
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
    "name": "小さな成功に満足して全社改革を放棄",
    "title": "小さな成功に満足して全社改革を放棄 - ブラック企業からの脱出",
    "description": "三人の明細にだけ、正しい残業代が載るようになった。 22時、違う部署の新人が、一人でパンを食べていた。",
    "shareText": "三人の明細にだけ、正しい残業代が載るようになった。\n22時、違う部署の新人が、一人でパンを食べていた。\n\n#三人だけの勝利 #ノベルゲーム",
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
    "description": "言いたいことは、全部言った。 次の交渉の日は、いつまでも決まらなかった。",
    "shareText": "言いたいことは、全部言った。\n次の交渉の日は、いつまでも決まらなかった。\n\n#交渉決裂 #ノベルゲーム",
    "emoji": "🗓️",
    "shareMessage": {
      "icon": "🗓️",
      "title": "誰かが、話し合いの席を失いました",
      "subtitle": "次の交渉の日は、まだ決まっていないそうです",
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
};
