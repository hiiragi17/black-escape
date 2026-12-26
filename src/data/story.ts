// このファイルは自動生成です。直接編集せず、story/*.yaml を直して npm run story:build を実行してください。

export interface Choice {
  text: string;
  next: string;
  /** この場面を通ってきたときだけ出す */
  ifPassed?: string;
  /** この場面を通ってきたときは出さない */
  unlessPassed?: string;
  /** ヒントを見る前だけ出す */
  beforeHint?: boolean;
  /** ヒントを見た後だけ出す */
  afterHint?: boolean;
}

interface StoryNode {
  /** 場面の見出し。エンディングにはない */
  title?: string;
  /** この場面で失敗した結末から、この場面に戻ってやり直せる */
  retry?: boolean;
  text: string;
  background: string;
  bgm: string;
  choices: Choice[];
  /** 来た道ごとに変わる文。最初に当てはまる1つだけを出す。at は本文に差し込む位置（文字数） */
  arrival?: { at: number; lines: Array<{ ifPassed?: string; text: string }> };
  /** エンディングに足す、通ってきた場面の文。at は本文に差し込む位置（文字数） */
  traces?: { at: number; lines: Array<{ ifPassed: string; unlessPassed?: string; text: string }> };
  /** エンディングの締め。最初に当てはまる1つだけを出す。at は本文に差し込む位置（文字数） */
  closing?: { at: number; lines: Array<{ ifPassed?: string; text: string }> };
}

interface StoryDataType {
  [key: string]: StoryNode;
}

export const storyData: StoryDataType = {
  "start": {
    "title": "片田舎の会社",
    "text": "ここは片田舎のとある会社。8時出社で20時退社がデフォルト。定時は17時。給料は安く、残業時間は多い。なのに売上は伸びていないらしい。\n\n毎朝8時、全員起立で社訓を唱和する。「一、会社は家族。一、残業は愛。一、有給は甘え」。声が小さいと、最初からやり直しだ。\n\n遅れて出社してきた部長が、俺の机に資料の束を置いた。「これ、今日中な」\n\n「お前、今年で何歳だっけ」\n\n「……25歳っす」\n\n「お前もそんな若くないんだなw もうアラサーじゃんww」\n\nはっ？ 25でアラサー？ 40後半のおじさんに言われたくないんだが。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "適当に笑って、束を引き受ける", "next": "eat_overtime_bread" },
      { "text": "よし殴ろう", "next": "punch_boss" },
      { "text": "「無理です」と、束を突き返す", "next": "mental_breakdown" }
    ]
  },

  "eat_overtime_bread": {
    "title": "残業パン",
    "text": "17時、総務の机に段ボールが置かれる。残業パンだ。なぜ配られるのかは、誰も知らない。定時で帰る人たちも、一つずつ持っていく。\n\n俺が手を伸ばせるのは、仕事が切れた22時過ぎ。残っているのは、誰も選ばなかった味だけだ。最後まで頑張った人ほど、まずいのを食べることになる。\n\n残業代がつくのは、22時からだ。昨日は23時過ぎまで残った。そのあと部長の飲み会に連れていかれ、後輩は潰れるまで飲まされた。帰りのタクシーは自腹だ。\n\n今日、先月の明細が配られた。ひと月の残業代、110円。\n\n部長は煙草を吸いに出たまま戻らないので、俺の班は誰も帰れない。\n\nもう、笑うしかない。笑っている場合でもない。\n\n23時過ぎ、部長は戻ると、鞄だけ持って帰っていった。やっと帰れる。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "帰って、転職サイトに登録する", "next": "job_hunt_start" },
      { "text": "帰りがけに、弁護士を探す", "next": "consult_lawyer_first" },
      { "text": "隣の同期に、労働組合の話をする", "next": "union_route" }
    ]
  },

  "punch_boss": {
    "text": "カッとなって、拳を振り上げた。思いっきり殴りつける。\n\n嫌な音と共に、部長が崩れ落ちた。\n\n部屋が静まり返った。誰も、俺に書類を持ってこなかった。ほんの数秒、気分がよかった。\n\n「おい、何やってんだお前！」\n\n即座に人事部に連れて行かれ、懲戒解雇が決まった。履歴に傷がついてしまった。\n\n「あー、やっちまった……」\n\nそう言いつつ、心は穏やかだった。\n\nもう二度と、あの会社に行かなくていいから。\n\nそう思えたのは、次の面接で、辞めた理由を聞かれるまでだった。\n\nどの会社でも、話はそこで終わった。\n\n貯金が底をついた夜、同期からメッセージが届いた。\n\n「お前の分、俺に回ってきたぞ」\n\n【バッドエンド：衝動的暴行で人生破綻】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "mental_breakdown": {
    "text": "その日から、部長の嫌がらせが始まった。\n\n挨拶をしても返ってこない。みんなの前で、小さなミスを何十分も責められる。「アラサーのくせに」と笑われる。飲み会には、断っても連れていかれた。\n\nひと月たった朝、会社のある駅で、電車を降りられなかった。体が動かなかった。\n\n「うつ病です」と、医師が言った。\n\n会社に診断書を送ると、「個人的な問題」と返ってきた。労災の申請は、認められるまで長くかかるという。\n\n退職の手続きは、郵便で済んだ。部長からは、最後まで何の連絡もなかった。\n\n【バッドエンド：報復で精神を病んで退職】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "job_hunt_start": {
    "title": "書けない職務経歴書",
    "retry": true,
    "text": "職務経歴書の画面を開いて、手が止まった。\n\n「成果」の欄に、書けることが見つからない。毎日あれだけ働いているのに、何をしたのかと聞かれると答えられない。\n\n登録すると、すぐに担当者から電話が来た。よく笑う人だった。\n\n「書類は何でもいいですよ。どうせ読まないんで。それより、来週で決まる会社があるんです。うちは何でも口で決まるんで、早いですよ」\n\nまともな会社なら、この欄を読むのだろうか。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「忍耐力」を、3行かけて書く", "next": "patience_hired" },
      { "text": "「一度も、定時で帰れていません」と書く", "next": "job_hunt_in_secret" },
      { "text": "担当者の言う、来週決まる会社に決める", "next": "another_black_company" }
    ]
  },

  "job_hunt_in_secret": {
    "title": "ホームの後輩",
    "retry": true,
    "text": "「成果」の欄を、そのまま送った。返事はほとんど来なかった。一社だけ、面接の案内が届いた。\n\n面接の朝、駅のホームのベンチに、後輩が座っていた。\n\n電車が来て、扉が開いて、閉まった。後輩は立ち上がらなかった。\n\n「あ、先輩。大丈夫っす。次のに乗るんで」\n\nその言い方で分かった。もう何本も、見送っている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "隣に座って、一緒に電車を1本見送る", "next": "first_interview" },
      { "text": "「俺は、慣れたよ」と笑ってみせる", "next": "told_junior_to_endure" },
      { "text": "眠る時間を削って、応募の数を増やす", "next": "job_search_burnout" }
    ]
  },

  "first_interview": {
    "title": "平日の昼の面接",
    "retry": true,
    "text": "二人で一本見送った。次の電車が来ると、後輩は立ち上がった。「行ってきます」。声は、さっきより少し大きかった。\n\n俺は午後だけ休みを取った。平日の昼間に、会社の外にいる。\n\n面接の部屋は静かだった。向かいに座った二人は、書類を丁寧に読んでから顔を上げた。\n\n「一度も定時で帰れていない、とありますね。今の会社を辞めたい理由を、教えてください」\n\n用意してきた答えがある。成長できる環境で、新しいことに挑戦したい。何度も練習した。\n\nけれど頭の中では、毎朝8時の声が鳴っていた。今朝も、声が小さいと二回やり直した。喉だけは、よく温まっている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "練習したとおり「挑戦したい」と答える", "next": "job_search_burnout" },
      { "text": "今の会社の悪口を、1時間かけて話す", "next": "interview_complaint" },
      { "text": "立ち上がって、今の会社の社訓を全力で叫ぶ", "next": "interview_honest" }
    ]
  },

  "interview_honest": {
    "title": "「有給は甘え」",
    "retry": true,
    "text": "「一、会社は家族！ 一、残業は愛！ 一、有給は甘え！」\n\n椅子が倒れた。声は裏返った。面接官は二人とも、口を開けたまま固まっていた。\n\n「……それを、毎朝？」\n\n「毎朝です。声が小さいと、最初からです」\n\n鞄から明細を出して、机に置いた。今度は誰も、理由を聞かなかった。\n\n3日後、担当の人から電話が来た。「内定です。来月からどうですか。細かいことは、入ってからのお楽しみで」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「書面をもらうまで、お断りします」", "next": "resignation_day" },
      { "text": "「よろしくお願いします」と、その場で受ける", "next": "another_black_company" },
      { "text": "返事の前に、部長に内定を自慢する", "next": "bragged_offer" }
    ]
  },

  "resignation_day": {
    "title": "退職届",
    "retry": true,
    "text": "翌日、書面が届いた。残業代は、1分から出ると書いてあった。読んで、今度は「お願いします」と返事をした。\n\n雇用の期間が決まっていなければ、申し入れから2週間で辞められる。民法にそう書いてある。何度も読んで、覚えた。\n\n朝礼の時間だ。部長の机の灰皿の下には、ひと月前に出した俺の有休の申請書が、まだ敷いてある。\n\n「次、社訓の唱和」\n\n全員が立った。内ポケットには、退職届が入っている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "退職届を、部長の煙草の箱に詰める", "next": "under_ashtray" },
      { "text": "社訓の代わりに、退職届を大声で読み上げる", "next": "resign_phone_threat" },
      { "text": "ひと月延ばして、後輩に仕事を全部教える", "next": "resignation_dragged" }
    ]
  },

  "resign_phone_threat": {
    "title": "電話を一本",
    "retry": true,
    "text": "「一身上の都合により！」\n\n声は、社訓のときより出た。全員が聞いた。もう、聞かなかったことにはできない。\n\n部長は携帯を取り出した。\n\n「次の会社、どこだよ。電話して、よーく話しといてやるよ」\n\n次の会社の面接官からは、昨日、確認の電話があった。あの叫びで、まだ耳が痛いらしい。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "土下座しながら、社訓を唱える", "next": "apologized_on_knees" },
      { "text": "部長の携帯を、力ずくで奪う", "next": "snatched_phone" },
      { "text": "「どうぞ。番号、読み上げます」", "next": "walk_home_last_day" }
    ]
  },

  "walk_home_last_day": {
    "title": "最後の日の帰り道",
    "retry": true,
    "text": "番号を最後まで読み上げると、部長は携帯を持ったまま、しばらく動かなかった。それから、黙ってポケットにしまった。\n\n最後の日。後輩と一緒に、歩いて帰った。\n\n「先輩がいなくなっても、俺は大丈夫っす」\n\n分かれ道まで来て、後輩が足を止めた。鞄の紐を、両手で握っている。\n\n何か、言わないといけない。そう思うのに、喉の奥が熱い。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "先輩らしくするのをやめて、声を上げて泣く", "next": "parting_and_cry_then_jobhunt" },
      { "text": "「お互い頑張ろうな」と、笑って見送る", "next": "left_junior_behind" },
      { "text": "会社に戻って、後輩の分の仕事を片付ける", "next": "health_breakdown" }
    ]
  },

  "patience_hired": {
    "text": "3行の「忍耐力」は、よく効いた。一週間で、内定が出た。\n\n「こういう人を探してたんです」と、新しい上司は俺の書類を指でたたいた。\n\n初日から、机に束が積まれた。上司は1時間の煙草休憩に出ていった。\n\n「忍耐力、あるんだよね？」\n\nあると書いたのは、俺だった。\n\n【バッドエンド：忍耐力を買われて】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "another_black_company": {
    "text": "初日の朝、渡された名札には、別の人の名前がうっすら残っていた。\n\n「前の人、急に来なくなってね」と、新しい上司が笑った。\n\n定時は18時。18時に立つ人は、誰もいなかった。\n\n22時、窓に自分の姿が映っている。蛍光灯の色まで、前の会社と同じだった。\n\n書面は、とうとう来なかった。最初の明細には「固定残業代（80時間分）」とあった。\n\n隣の席の新人が、俺の顔を見て言った。\n\n「きついのって、最初だけですよね？」\n\n答えを、俺は知っていた。\n\n【バッドエンド：窓の明かりの、内側】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "told_junior_to_endure": {
    "text": "「……そうっすよね」と、後輩は次の電車に乗った。\n\nほっとしたような顔だった。だから俺も、ほっとした。励ませたのだと思った。\n\nそれから後輩は、本当に頑張った。誰よりも早く来て、誰よりも遅く帰った。「勿論っすよ」の返事が、日ごとに早くなった。\n\nふた月後の朝、後輩は来なかった。次の日も、その次の日も。\n\n机の上に、几帳面に付箋を貼ったノートが残っていた。最初のページに、大きな字で書いてある。\n\n「そのうち慣れる（先輩）」\n\n「あいつ、根性なかったな」\n\n部長はそう言って、煙草休憩に出ていった。\n\n【バッドエンド：「そのうち慣れるよ」】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "job_search_burnout": {
    "text": "応募をやめた日も、また始めた日もあった。そのうち、今日がどちらの日なのかも、分からなくなった。\n\n最後に届いた不採用のメールを読んで、何も感じなかった。悲しくも、悔しくもない。便利になったものだと思った。\n\n転職サイトから、毎朝メールが届く。「あなたにぴったりの求人があります」\n\n配信を止めるボタンを押した。携帯が静かになった。\n\n「お前、25だろ。もうそんな若くないんだって」\n\n部長が笑う。「ははは……そうですね」と、俺も笑った。\n\n誰かに負けたわけではない。ただ、自分をかばう力が残っていなかった。\n\n次の給料日、明細を開けずに引き出しへ入れた。もう、おかしいとは思わなかった。\n\n【バッドエンド：もう、おかしいと思わない】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "first_interview",
          "text": "「新しいことに挑戦したいです」。面接官はうなずいて、書類を閉じた。一週間後、不採用のメールが来た。次の会社でも、同じ答えをした。同じだった。"
        },
        {
          "text": "寝る時間を削って、応募の数を増やした。"
        }
      ]
    }
  },

  "interview_complaint": {
    "text": "止まらなかった。部長のこと。煙草のこと。土曜日のこと。給料のこと。\n\n40分を過ぎたところで、面接官の一人が時計を見た。1時間たって、もう一人が立ち上がった。\n\n「お話は、よく分かりました」\n\n不採用のメールには、理由が一行だけあった。「弊社の良いところを、一度もお聞きになりませんでした」\n\n次の面接の案内は、来なかった。帰りの電車で、続きを誰に話すかを考えた。聞いてくれる人は、思いつかなかった。\n\n【バッドエンド：1時間の演説】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "bragged_offer": {
    "text": "「内定、出たんですよ」\n\n言ってやった。部長の顔が固まるのを、ゆっくり眺めた。\n\n部長は、笑顔で携帯を取った。「どこの会社？ あ、書類が落ちてた。ここかあ」\n\n翌日、担当の人から電話があった。\n\n「今回は、ご縁がなかったということで」\n\n「な、そんな若くないんだから、無理すんなよ」と、部長は肩をたたいた。灰皿の下に、俺の内定の案内が敷いてあった。\n\n【バッドエンド：言ってやった、その日だけ】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "under_ashtray": {
    "text": "部長は、煙草を抜こうとして、退職届を引っぱり出した。広げもしなかった。灰皿を持ち上げ、下に敷いた。有休の申請書の、上に重ねて。\n\n「受け取ってないからな」\n\n次の週も、その次の週も、束は届いた。入社の日は過ぎた。\n\n灰皿の下の紙は、端から茶色くなっていく。\n\n声に出して言えばよかった。誰かに聞かれていれば、なかったことには、できなかった。\n\n【バッドエンド：この灰皿の下に】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "resignation_dragged": {
    "text": "朝礼の後、部長の机に退職届を置いた。「後輩に全部教えたいんで、ひと月延ばします」。自分から言った。\n\n部長は中も見ずに突き返した。「じゃあ、日付だけ直しといて」\n\n後輩には、ひと月で全部教えた。すると部長は言った。「後輩一人じゃ回らないだろ。後任が決まるまで頼むよ」\n\n「募集はかけてる」と部長は言う。求人を探してみたが、うちの会社の名前はどこにもなかった。\n\n入社の日を、一度延ばしてもらった。二度目を頼んだとき、電話の向こうの人は、しばらく黙ってから言った。\n\n「お待ちしたかったのですが」\n\n責める声ではなかった。それがこたえた。\n\n引き出しの中で、退職届の角が丸くなっていく。日付のところだけ、三度書き直した跡がある。\n\nいい人だと思われたかった。それだけのことに、出口をひとつ使ってしまった。\n\n【バッドエンド：日付を書き直した退職届】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "apologized_on_knees": {
    "text": "床は、思ったより冷たかった。\n\n「一、会社は家族」。そこまで唱えて、声が震えた。\n\n「それだけは、勘弁してください」\n\n部長は、携帯をしまった。「分かればいいんだよ」\n\nそれから、何かあるたびに、部長は携帯を出して見せるようになった。出すだけで、俺は「はい」と言う。\n\n退職届は、引き出しに戻した。次の会社には、行けないと伝えた。電話の向こうの人は、何度も理由を聞いた。俺は、言えなかった。\n\n【バッドエンド：携帯を見せるだけで】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "snatched_phone": {
    "text": "考えるより先に、手が出た。携帯は床に落ちて、画面が割れた。\n\n「見たな？ 全員、見たな？」\n\n今度は、部長が大声を出した。\n\n辞めるはずの会社から届いたのは、懲戒の通知だった。次の会社にも、話が伝わった。\n\n「事情は、おありだったのでしょうが」\n\n割れた画面の中で、電話は一度も、かかっていなかった。\n\n【バッドエンド：割れた画面】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "left_junior_behind": {
    "text": "手を振って、振り返らずに帰った。会社を辞めたのは、正しい判断だったと今でも思う。\n\n新しい会社では、残業をすれば、その分の金が出る。よく眠れるようになった。\n\n同期から電話が来たのは、3か月後だった。\n\n「あいつ、倒れた」\n\n後輩のことだと、すぐに分かった。\n\n命に別状はない。もう会社には戻らないらしい。\n\n「あいつさ、お前が辞めた日、言ってたんだ。俺は大丈夫っすって」\n\n電話を切ったあと、台所で、鍋が吹きこぼれていた。\n\nあの分かれ道で、後輩は何か言いたそうだった。気づいていたのに、背を向けた。\n\n俺は逃げ切った。それは嘘ではない。\n\nその夜から、また眠れなくなった。\n\n目を閉じると、あの声がする。\n\n「先輩、俺は大丈夫っす」\n\n【バッドエンド：逃げ切った、ひとりで】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "parting_and_cry_then_jobhunt": {
    "text": "声を上げて泣いた。みっともないくらいに泣いた。\n\n後輩は、しばらく黙って立っていた。\n\n「……先輩も、限界だったんすね」\n\n鞄の紐を握っていた手が、離れた。\n\n「俺も、辞めます」\n\n翌月、俺は新しい会社にいた。初出勤の朝、携帯に後輩からメッセージが届いた。\n\n「俺も、次が決まりました」\n\n朝日が眩しい。深く息を吸った。\n\n新しい人生の始まりだ。\n\n【グッドエンド：転職成功で新たな人生へ】",
    "background": "/images/bg/beach.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [],
    "traces": {
      "at": 145,
      "lines": [
        {
          "ifPassed": "resignation_day",
          "text": "あの月の給与明細は、捨てずに取ってある。もう、見ても怖くない。"
        }
      ]
    }
  },

  "health_breakdown": {
    "text": "会社の廊下を歩いていたはずだった。\n\n気がつくと、白い天井が見えた。過労で倒れたのだと、医師が教えてくれた。\n\n「しばらく休養が必要です」\n\n枕元で携帯が鳴った。部長だった。\n\n「休む？ 困るなあ。で、あの資料はどこにある？」\n\n場所を答えた。答えてしまった。「助かった」と言って、電話は切れた。\n\n体調が戻る前に、退職することになった。俺がいなくなっても、会社は明日も8時に始まる。\n\n【バッドエンド：過労で体調崩して強制退職】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "consult_lawyer_first": {
    "title": "弁護士を探す",
    "retry": true,
    "text": "弁護士に頼む。言葉にすると、急に大ごとに思えた。\n\n検索したのは、帰りがけの会社の廊下だ。電波時計は、日付と23時を光らせていた。\n\n検索すると、事務所の名前がいくつも並んだ。「即日解決」の大きな広告。駅前の、ガラス張りの立派な事務所。\n\nその下に、一軒だけ、手書きの看板の写真があった。字がひどく下手だ。\n\n「残業代の相談ばかり来ます。看板を直すお金は、まだありません」\n\n写真の下に、小さく「夜も開けています」。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "字が下手な看板の事務所の戸をたたく", "next": "lawyer_initial_consultation" },
      { "text": "「即日解決」の事務所に、今日会いに行く", "next": "incompetent_lawyer" },
      { "text": "駅前の、いちばん立派な事務所にお願いする", "next": "lawyer_initial_consultation_bad" }
    ]
  },

  "lawyer_initial_consultation": {
    "title": "初めての相談",
    "retry": true,
    "text": "下手な字の看板の奥に、弁護士は一人で座っていた。\n\n「さかのぼって請求できるのは、今の法律では3年分です。まだ全部間に合いますよ」\n\n弁護士は、明細を机に置いた。\n\n「数字は分かりました。分からないのは、会社の空気です。聞かせてください。できれば、詳しく」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "会社の間取りを、床にテープで再現する", "next": "lawyer_refuses_case" },
      { "text": "要点を、3分できれいにまとめる", "next": "quick_low_settlement" },
      { "text": "立ち上がって、社訓を歌にして聞かせる", "next": "evidence_collection_phase" }
    ]
  },

  "evidence_collection_phase": {
    "title": "働いた時間を集める",
    "retry": true,
    "text": "社訓に2番はないので、途中から作った。歌い終えると、弁護士は目頭を押さえた。\n\n「やりましょう。次は、働いた時間です。日付と時刻が、勝手に残るものがいい」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "残業パンの包み紙に、時刻を書いてためる", "next": "deleted_mail" },
      { "text": "毎晩、時計の前でピースをして自撮りする", "next": "lawyer_strategy_meeting" },
      { "text": "記憶を頼りに、3年分の表を作る", "next": "lawyer_white_days" }
    ]
  },

  "lawyer_strategy_meeting": {
    "title": "仲間",
    "retry": true,
    "text": "ピースの写真が、ふた月分たまった。どの写真も、23時を過ぎている。目だけが、だんだん死んでいく。\n\n弁護士が計算した金額は、俺の年収より多かった。\n\n「会社の中にも、味方がいると心強いんですが」\n\n隣の席の同期の手帳は、正の字でびっしり埋まっている。部長の煙草休憩を数えたものらしい。回数の横に、何分だったかも書いてある。正の字は、朝8時の欄がいちばん多い。部長は出社が遅いのではない。社訓の時間は、会社の裏で煙草を吸っているのだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "正の字の同期を、昼に誘う", "next": "lawyer_individual_negotiation" },
      { "text": "「部長を辞めさせたいんです」と訴える", "next": "client_lawyer_conflict" },
      { "text": "後輩に、証言を書いてもらう", "next": "intimidation_success" }
    ]
  },

  "lawyer_individual_negotiation": {
    "title": "請求書が届いた日",
    "retry": true,
    "text": "同期は「やっと数字の使い道ができた」と言って、手帳を貸してくれた。ついでに、部長の声まねで「会議室な」と言った。少し離れた席の部長が、顔も上げずに「おう」と返事をした。まねだとは、気づいていないらしい。\n\nその週、弁護士の名前が入った封筒が、会社に届いた。部長が、それを持って俺の席まで来た。\n\n部長は、自分に都合の悪い紙を、読まずに机の奥にしまう。全員が知っている。今日の封筒は、差出人の名前だけで、中身が分かったらしい。\n\n「お前、会社を訴えるのか。30万で手を打とうや。会議室で、弁護士抜きで」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "部長の目の前で、封筒を社訓の節で歌う", "next": "lawyer_negotiation_breakdown" },
      { "text": "部長の手から封筒を抜き、朗読して拍手する", "next": "company_initial_response" },
      { "text": "部長の口まねで、金額を吊り上げに会議室へ行く", "next": "quick_low_settlement" }
    ]
  },

  "company_initial_response": {
    "title": "会社の言い分",
    "retry": true,
    "text": "封を切って請求額を読み上げ、手を叩いた。部屋がざわつき、何人かがつられて拍手した。\n\nひと月後、会社の弁護士から書面が届いた。\n\n「残業は、本人が自分の判断で行ったものである」\n\n急いで作ったらしい。俺の名前の漢字が違う。「定時」が「停止」になっている。日付は去年だ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "徹夜で、20枚の反論を書いて送りつける", "next": "lawyer_negotiation_breakdown", "beforeHint": true },
      { "text": "赤ペンで大きく「0点」と書いて、送り返す", "next": "lawyer_negotiation_breakdown", "afterHint": true },
      { "text": "もう疲れた。30万円で区切る", "next": "quick_low_settlement" },
      { "text": "書面を持って会議室へ行き、大声で読み上げる", "next": "lawyer_negotiation_breakdown", "beforeHint": true },
      { "text": "赤ペンで誤字を直して、送り返す", "next": "negotiation_pressure_tactics", "afterHint": true }
    ]
  },

  "negotiation_pressure_tactics": {
    "title": "仕事のない席",
    "retry": true,
    "text": "赤ペンの返事の次の週、俺の席は、部屋の一番奥に移された。\n\n「お前の仕事はないから。座ってるだけでいいぞ」\n\n部長は、笑って続けた。\n\n「海でも行くか？ 訴えを下げるなら、有給は全部通してやるぞ」\n\n労働審判を申し立てた、と弁護士から連絡が来た。それまでは、この席だ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁当を広げ、17時に「お先です」と叫んで帰る", "next": "labor_tribunal" },
      { "text": "席で、17時まで社訓を小声で唱え続ける", "next": "empty_desk" },
      { "text": "部長の条件をのんで、有給で海へ行く", "next": "intimidation_success" }
    ]
  },

  "labor_tribunal": {
    "title": "労働審判の日",
    "retry": true,
    "text": "「お先です」と叫んで帰る俺を、部長は毎日、口を開けて見ていた。ひと月後、審判の日が来た。\n\n裁判所の部屋は、思っていたより狭かった。審判官が一人、審判員が二人。俺の隣には弁護士。向かいに、人事部長と部長が座っている。\n\n「残れなんて、一度も言ってませんよ」と部長は言った。\n\n審判官が、俺を見た。「では、なぜ残っていたのですか」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "涙ながらに、3年間を訴える", "next": "lawyer_negotiation_breakdown" },
      { "text": "部長の煙草の本数を読み上げる", "next": "quick_low_settlement", "beforeHint": true },
      { "text": "部長の口まねで「今日中な」と言う", "next": "settlement_amount_negotiation", "afterHint": true },
      { "text": "時刻と金額を、正確に読み上げる", "next": "quick_low_settlement", "beforeHint": true },
      { "text": "部長の口まねで、先に「おう」と返事をする", "next": "quick_low_settlement", "afterHint": true }
    ]
  },

  "settlement_amount_negotiation": {
    "title": "解決の案",
    "retry": true,
    "text": "「おう、今日中な。俺がそう言ったら、残るんだよ」\n\n部長は、反射で言った。それから、固まった。審判官のペンが走った。\n\n審判官が解決の案を示した。会社は、8割なら払うと言う。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「全額か、部長が社訓を唱えるか選んでください」", "next": "company_counteroffer" },
      { "text": "「全額か、部長に有休を取らせるか選んでください」と迫る", "next": "client_lawyer_conflict" },
      { "text": "案を断って、判決まで争う", "next": "judgment_too_late" }
    ]
  },

  "company_counteroffer": {
    "title": "家に届いた12ページ",
    "retry": true,
    "text": "部長は長いこと黙った。隣の人事部長が、ため息をついて言った。「……全額で」\n\n審判官が言った。「では、合意の文面は会社で用意して、次の期日までに」\n\n全額と聞いて、ようやく決心がついた。その日の帰りに、退職届を出した。\n\n数日後、合意の書類が会社から届いた。弁護士を通さず、俺の家に直接だ。12枚ある。話し合ったことは、2枚で足りるはずだ。\n\n人事部長から電話が来た。「先生はお忙しいでしょうから。今日中にお返事をいただければ、来週には振り込めます」\n\n12枚の紙を前にすると、手が勝手に端をそろえる。毎晩、束をそろえてきた癖だ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "金額だけ確かめて、署名する", "next": "unfair_contract_terms" },
      { "text": "早く振り込むなら、と今日署名する", "next": "rushed_signature" },
      { "text": "返事の前に、12枚で鶴を折り始める", "next": "settlement_agreement_review" }
    ]
  },

  "settlement_agreement_review": {
    "title": "11ページ目の一文",
    "retry": true,
    "text": "1枚ずつ鶴にしていくと、11枚目で手が止まった。この1枚だけ、紙が薄くて折りにくい。よく見ると、字も小さい。\n\n弁護士に電話すると、「その1枚を、読み上げてください」と言われた。\n\n「退職後2年間、同じ業界の会社に勤めないこと」\n\n読み上げると、弁護士はしばらく黙った。「同じ業界には戻れない、という意味です。法的には争えますが、向こうは振り込みを止めるでしょう。黙らせる材料が要ります。あの部長のことは、あなたのほうが詳しいでしょう」\n\nその晩、人事部長からまた電話が来た。「どの会社にもある、普通の一文ですよ。お互い様です」\n\nお互い様。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "額を下げられないように、このまま署名する", "next": "unfair_contract_terms", "beforeHint": true },
      { "text": "署名の代わりに、拇印を10個押して返す", "next": "unfair_contract_terms", "afterHint": true },
      { "text": "署名して、一文の横に「お互い様」と書いて返す", "next": "unfair_contract_terms", "beforeHint": true },
      { "text": "「では部長も2年、禁煙で」と書き足して返す", "next": "receive_settlement_money", "afterHint": true },
      { "text": "全部白紙に戻して、裁判でやり直す", "next": "judgment_too_late" }
    ]
  },

  "receive_settlement_money": {
    "text": "翌朝、人事部長から電話が来た。「例の一文は、消しますので。禁煙の話は、なかったことに」\n\n振り込まれた日、銀行の機械の前で、しばらく動けなかった。全額だった。今までの明細とは、比べものにならなかった。\n\nあの夜も、あの夜も、俺は働いていた。それがようやく、本当のことになった。\n\nひと月後、海の見える町で、後輩と会った。俺は次の会社が決まっていた。同じ業界の、17時に電気が消える会社だ。\n\n後輩は、しばらく海を見ていた。それから、携帯の写真を見せた。\n\n会社の時計の前で、ぎこちなくピースをしている。23時10分。\n\n「俺も、始めたんです」\n\n俺は財布から名刺を出した。最後の日に弁護士がくれた、やっぱり下手な字の名刺だ。\n\n「一人で行くなよ。最初は、歌の練習からだ」\n\n【グッドエンド：弁護士による和解成功】",
    "background": "/images/bg/beach.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": []
  },

  "incompetent_lawyer": {
    "text": "「即日で解決しますよ」\n\n本当に、その日のうちに終わった。弁護士は明細を見ずに、会社へ電話を一本かけた。\n\n「10万円でまとまりました。費用を引いて、お振り込みします」\n\n通帳に載ったのは、2万円と少しだった。\n\n翌日、部長が明細を配りながら言った。\n\n「お前、弁護士に頼んだんだって？ いい勉強になったな」\n\n給料は、今月も何も変わっていなかった。\n\n【バッドエンド：即日解決】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "lawyer_initial_consultation_bad": {
    "text": "大理石の受付で、温かいお茶が出た。\n\n「円満な解決が得意でして。まずは、話せば分かりますよ」\n\n3日後、部長が俺の机に来た。振り返ると、すぐ後ろに立っていた。\n\n「聞いたぞ。うちの顧問の先生のところに行ったんだって？」\n\nいつもの倍の束が、机に置かれた。\n\n【バッドエンド：話せば分かる、と言われて】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "lawyer_refuses_case": {
    "text": "会社の間取りを、床にテープで再現した。部長の席は、特に丁寧に貼った。\n\n弁護士は、最後まで黙って見ていた。それから、困った顔で言った。「あの……あとで、剥がしてもらえますか」\n\n「もし、言葉で話せるようになったら、また来てください」\n\n帰り道、23時まで残った日のことを思い出した。部長の束が、机に積まれていく音も。\n\n歌ってでも、言えばよかった。もう一度予約する勇気は、とうとう出なかった。\n\n【バッドエンド：テープだらけの相談室】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "lawyer_white_days": {
    "text": "ふた月後、会社の弁護士と向かい合った。\n\n「この日は、定時で帰っていますね」\n\n会社の弁護士は、カレンダーの白い日を一つずつ指で数えた。\n\nいた。その日も、いた。なのに、言えるものがない。\n\n認められた分は、思っていた額の、ずっと手前だった。\n\n次の朝も、8時に席に着いた。\n\n「会社に請求して、それだけ？」\n\n部長は笑って、束を置いた。\n\n【バッドエンド：白い日】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "deleted_mail": {
    "text": "残業パンの包み紙に、退社した時刻を書いた。ひと月で、引き出しがいっぱいになった。\n\n事務所へ持っていく朝、引き出しを開けると、空だった。\n\n「ゴミは捨てといたぞ。パンの袋ばっかりためるなよ」\n\n部長は、笑っていた。\n\n手元には、何も残っていない。命じられた証拠は、どこにもなくなった。\n\n【バッドエンド：消えた包み紙】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "empty_desk": {
    "text": "書くことは、毎日あった。8時、机には何もない。10時、誰も話しかけてこない。17時まで、社訓を小声で唱え続けた。\n\n三週目の朝、手帳を開いても、字が書けなかった。\n\n「よく座ってられるなあ。感心するよ」\n\n部長の声が、遠くから聞こえた。\n\n病院の帰り、弁護士に電話をした。「続けられません」と言うのが、やっとだった。\n\n【バッドエンド：何もない机】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "client_lawyer_conflict": {
    "text": "「会社の人事を、こちらから求めることはできません。請求できるのは、払われていない賃金と……」\n\n「じゃあ、あの人は何も失わないんですか」\n\n声が大きくなった。弁護士は何も悪くない。分かっているのに、止まらなかった。\n\n「部長が辞めないなら、意味がないんです。それができないなら、何のための弁護士なんですか」\n\n長い沈黙があった。\n\n「申し訳ありません。私では、お力になれません」\n\n預けていた記録が、封筒に入って戻ってきた。\n\n怒る相手を、間違えた。部長には一度も言えなかったことを、味方になってくれた人に、全部ぶつけた。\n\n【バッドエンド：怒る相手を間違えた】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "labor_tribunal",
          "text": "弁護士が、小声で言った。「解決の案で、有休までは決められないんです」\n\nそれを聞いて、部長が笑った。「有休は甘えだからな」。あの顔が明日も会社にあるなら、8割の金に意味はないと思った。俺は、弁護士に言った。「だったら、あの人を辞めさせてください」"
        },
        {
          "text": "部長を辞めさせたい。それだけを、繰り返した。"
        }
      ]
    }
  },

  "intimidation_success": {
    "text": "「分かりました」と弁護士は言った。「あなたが決めることです。……大丈夫ですか」\n\n大丈夫です、と答えた。\n\n次の日、俺の机には、また書類の束が積まれていた。\n\n「大人になったなあ」と、部長が肩を叩く。\n\n積まれた束を見て、少しほっとした。そのことが、何より怖かった。\n\n後輩は、もう俺に何も聞かなかった。聞いても仕方がないと、思わせてしまったのかもしれない。\n\n携帯の中に、時計の前でピースをした写真が残っている。消せないまま、請求できる夜が、一日ずつ期限を過ぎていく。\n\n【バッドエンド：期限を過ぎていく夜】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "negotiation_pressure_tactics",
          "text": "有給の紙を出すと、部長は念を押した。「取り下げるんだな」。俺はうなずいて、海へ行った。波を見ているあいだは、何も考えずに済んだ。"
        },
        {
          "text": "後輩が証言を書いた次の日から、後輩は倉庫の片付けを命じられた。埃で真っ黒な手を見て、俺は請求を取り下げた。"
        }
      ]
    }
  },

  "lawyer_negotiation_breakdown": {
    "text": "言いたかったことが、全部出た。煙草休憩のこと。後輩のこと。給料のこと。自分でも驚くほどの勢いだった。\n\n部長は、一歩下がって、怯えた顔をしてみせた。\n\n「ほら、こういう奴なんですよ。みんな、怖がってるんです」\n\n人事部長が、静かにメモを取っている。\n\nその日から、会社の書面には同じ言葉が並ぶようになった。「本人の言動にも、問題があった」\n\n最後に残ったのは、わずかなお金と、怒鳴る男という評判だった。\n\n入社してからずっと、俺を追い詰めてきたのは、あっちだったのに。\n\n\n\n【バッドエンド：怒鳴ったのは、一度だけ】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "labor_tribunal",
          "text": "泣きながら話すうちに、声が大きくなった。机を叩いていた。"
        },
        {
          "ifPassed": "company_initial_response",
          "text": "会議室で、部長と人事部長と向き合った。部長が鼻で笑った。「ずいぶん元気な返事だな」。腹が立って、止まらなくなった。"
        },
        {
          "text": "歌は、途中から怒鳴り声になっていた。"
        }
      ]
    },
    "closing": {
      "at": 236,
      "lines": [
        {
          "ifPassed": "labor_tribunal",
          "text": "帰り道のことは、よく覚えていない。"
        },
        {
          "ifPassed": "company_initial_response",
          "text": "帰り道、書面を読み返した。名前の漢字まで違う。怒る代わりに、黙って直して返してやればよかった。"
        }
      ]
    }
  },

  "quick_low_settlement": {
    "text": "30万円で、名前を書いた。\n\n終わった。そう思ったら、足の力が抜けた。やっと眠れると思った。\n\n夜、布団の中で、つい計算してしまった。会社に残った夜の数で、30万円を割る。\n\n一晩、500円に届かなかった。\n\n書類には、「今後、会社に何も請求しない」と書いてあった。もう、足りないとは言えない。\n\n明日も、俺はあの会社に行く。部長は後輩に束を渡して、「今日中な」と言い、煙草を吸いに出ていくだろう。\n\n30万円は、会社にとって、ずいぶん安い買い物だったのだと思う。\n\n\n\n【バッドエンド：一晩、500円】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "labor_tribunal",
          "text": "審判官は、少し首をかしげた。「それで、残れと言われた証拠は、ないんですね？」。答えに詰まった。審判官は言った。「では、会社の案の30万円で、どうでしょう」。隣の弁護士が何か言いかけたときには、もううなずいていた。"
        },
        {
          "ifPassed": "company_initial_response",
          "text": "書面の最後の一行に、30万円とあった。"
        },
        {
          "ifPassed": "lawyer_individual_negotiation",
          "text": "口まねは、そっくりだった。けれど会議室には、もう30万円の書類が用意してあった。"
        },
        {
          "text": "3分の説明は、よくまとまっていた。「では、争わず早めに」と弁護士は言った。ひと月後、会社が出してきた金額は30万円だった。"
        }
      ]
    },
    "closing": {
      "at": 234,
      "lines": [
        {
          "ifPassed": "labor_tribunal",
          "text": "眠れないまま、もう一つ思い出した。帰りの廊下で、清掃の人が同僚に「それ、今日中ね」と声をかけた。通りかかった部長が、反射で「はい」と返事をしていた。思い出しても、もう使う場所はなかった。"
        }
      ]
    }
  },

  "rushed_signature": {
    "text": "「それなら、今日中に」と人事部長は言った。\n\n送り返した署名の上には、「今後、一切の請求をしない」という一行があった。\n\n書類の金額は、書き換えられていた。振り込まれたのは、話し合った額の半分にも届かなかった。\n\n「どうして、相談してくれなかったんですか」\n\n弁護士の声は、静かだった。\n\n早く終わらせたかった。それだけだった。\n\n残りは、もう誰にも請求できない。\n\n【バッドエンド：急いだ署名】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "unfair_contract_terms": {
    "text": "お金は、約束どおり振り込まれた。会社とは、もう関係がない。\n\nそう思っていた。\n\n春、いい会社に出会えた。面接で、これまでの仕事の話をした。初めて、これまでの自分を褒めてもらえた。\n\n内定の連絡の次に来たのは、取り消しの連絡だった。\n\n「前の会社から、うちに通知が届きまして」\n\n退職後2年間、同じ業界の会社に勤めないこと。\n\n部長の顔が浮かんだ。会社を辞めても、俺はまだ、あの会社の中にいた。\n\n\n\n【バッドエンド：11ページ目の一文】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 164,
      "lines": [
        {
          "ifPassed": "settlement_agreement_review",
          "text": "11ページ目の一行。分かっていて、判を押して返した。こんなに早く効くとは、思っていなかった。"
        },
        {
          "text": "書類の11ページ目に、たしかに俺の署名の上に、そう書いてある。"
        }
      ]
    },
    "closing": {
      "at": 199,
      "lines": [
        {
          "ifPassed": "settlement_agreement_review",
          "text": "取り消しの連絡を受けた帰り、前の会社の前を通った。喫煙所で、部長が誰かにぼやいていた。「家でも禁煙しろって言われてよ。俺から煙草を取ったら、何も残らん」。聞いたところで、一度返した紙は戻らない。"
        }
      ]
    }
  },

  "judgment_too_late": {
    "text": "事件は、裁判に移った。\n\n判決の日、弁護士が小さくうなずいた。\n\n全額が、認められた。会社の責任も、はっきりと書かれていた。\n\n全部、本当のことだった。裁判所が、そう言ってくれた。ここまで、1年以上かかった。\n\n会社が潰れたと聞いたのは、その3日後だった。\n\n片田舎の建物の前に、紙が一枚貼ってある。同期と後輩が、その前に立っていた。二人とも、先月の給料が出ていないという。\n\n部長は、とっくに別の会社に移っていた。\n\n「先輩、勝ったんすよね」\n\n後輩が言った。嫌味ではなかった。\n\n判決の紙を持ったまま、何も答えられなかった。\n\n【バッドエンド：勝訴、払う相手なし】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_route": {
    "title": "組合、ないのかなあ",
    "retry": true,
    "text": "「労働組合とか、ないのかなあ」\n\n「うちにはないだろ、そんなの」同期は声を落とした。\n\nないなら、作れないのかな。言ってから、自分で驚いた。\n\n壁の社訓が目に入る。「一、会社は家族」\n\n家族の困りごとは、どこで話すものだろう。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "社内の五人に声をかけて、返事を待つ", "next": "union_info_leak" },
      { "text": "給湯室に二人を呼んで「家族会議をします」", "next": "research_union" },
      { "text": "まず一人で、人事部に聞きに行く", "next": "union_solo_failure" }
    ]
  },

  "research_union": {
    "title": "名乗り",
    "retry": true,
    "text": "「家族会議って何だよ」と言いながら、同期は来た。後輩も来た。\n\n組合は、二人いれば作れる。役所への届け出もいらない。\n\nただ、部長は「組合」という言葉が何より嫌いだ。社訓の話をしている間だけは、なぜか機嫌がいい。\n\n後輩が聞いた。「名前、どうするんすか」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "規約を作り、「社訓を守る会」と名乗る", "next": "form_union_three" },
      { "text": "先に専務に相談してから決める", "next": "union_crushed_early" },
      { "text": "規約はあとにして、要求だけ先に出す", "next": "informal_group_failure" }
    ]
  },

  "form_union_three": {
    "title": "最初の一手",
    "retry": true,
    "text": "社訓を守る会。部長は「感心じゃないか」と言って、渡された規約を大声で読み上げた。専務の前だと、渡された紙は何でも読む人だ。\n\n委員長は俺になった。\n\n人事部長の口癖がある。「残業代は、申請書を出した分しか払えません」\n\nその申請書の束は、棚で黄ばんでいる。出した人を、見たことがない。手元の手帳には、3年分の退社時刻がある。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "人事部長が用意した紙に、名前を書く", "next": "union_legal_mistake" },
      { "text": "申請書を紙飛行機にして、部長に飛ばす", "next": "union_dissolution" },
      { "text": "残業の申請書を、3年分まとめて出す", "next": "company_union_busting" }
    ]
  },

  "company_union_busting": {
    "title": "呼ばれた後輩",
    "retry": true,
    "text": "申請書は、台車で運んだ。\n\n次の日、後輩が人事部に呼ばれた。「面談です。一人で来てください」\n\n後輩の顔は、もう真っ青だ。\n\n会社は家族。家族の面談に、兄が同席してはいけない決まりはない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁当を二つ持って、面談に同席する", "next": "union_member_wavering" },
      { "text": "人事部長の胸ぐらをつかみに行く", "next": "violent_confrontation" },
      { "text": "「辞めたければ、辞めていいからな」と送り出す", "next": "union_split" }
    ]
  },

  "union_member_wavering": {
    "title": "主任の誘い",
    "retry": true,
    "text": "弁当の匂いの中で、人事部長は5分で面談を切り上げた。\n\n次の週、同期と後輩に、それぞれ別の声がかかった。\n\n「主任にならないか。会を抜けるならね」\n\n主任の席は、一つしかないはずだ。同じ話が、二人に来ている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「受けるふりをして、探ってくれ」と後輩に頼む", "next": "union_internal_conflict" },
      { "text": "「どっちでもいいよ」と、二人に任せる", "next": "union_split" },
      { "text": "三人そろって「主任になります」と押しかける", "next": "gather_union_evidence" }
    ]
  },

  "gather_union_evidence": {
    "title": "三枚の明細",
    "retry": true,
    "text": "三人の主任志望に、人事部長は「少し考えます」と言ったきり、二度とその話をしなかった。\n\nファミレスの机に、給与明細を並べた。残業代、110円。110円。110円。\n\n同期は、部長の怒鳴り声も録ってあるという。\n\nそういえば、社訓の額の隣に、何も掛かっていない釘がある。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "夜に一人で残って、勤怠表を写す", "next": "evidence_discovered" },
      { "text": "110円の明細を額に入れて、社訓の隣に飾る", "next": "union_day_before" },
      { "text": "録音を、今夜のうちに公開する", "next": "evidence_backfire" }
    ]
  },

  "union_day_before": {
    "title": "前の日の打ち合わせ",
    "retry": true,
    "text": "朝礼のたび、全員が110円の額を見上げるようになった。\n\n三人で、団体交渉の申入書を出した。専務の前で渡された部長が大声で読み上げて、日取りが決まった。\n\n交渉の前の日、「打ち合わせ」と言われて会議室に呼ばれた。会社の弁護士が座っていた。町の外から来た人で、この会社の朝を知らない。\n\n「穏便に、一人5万円でいかがですか。こちらの紙に署名を」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "返事の代わりに、三人で社訓を唱和する", "next": "union_read_payslip" },
      { "text": "署名欄に、社訓を書いて出す", "next": "union_legal_mistake" },
      { "text": "揉めるよりはと、5万円で決める", "next": "weak_union_settlement" }
    ]
  },

  "union_read_payslip": {
    "title": "団体交渉の日",
    "retry": true,
    "text": "「有給は甘え！」の声が廊下まで響き、会社の弁護士は青い顔で帰った。\n\n団体交渉の日。向かいには、人事部長、専務、部長、会社の弁護士。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「残業を認めるまで、次の話はしません」", "next": "union_bargaining_breakdown" },
      { "text": "明細を部長に渡して「読み上げてください」", "next": "cut_executive_pay" },
      { "text": "明細を、三人で部長に朗読して聞かせる", "next": "violent_confrontation" }
    ]
  },

  "cut_executive_pay": {
    "title": "赤字の言い訳",
    "retry": true,
    "text": "「残業代……ひゃく、じゅうえん」\n\n読んだ本人が、いちばん驚いた顔をした。専務は、部長の顔を長いこと見ていた。\n\n人事部長が咳払いをする。「台車の申請書は、受け付けました。ですが、会社は赤字です。払う原資がありません」\n\n部長の胸ポケットで、煙草の箱がつぶれている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「分割でもいいので、お願いします」", "next": "union_verbal_promise" },
      { "text": "疲れた後輩を帰して、出された額で手を打つ", "next": "weak_union_settlement" },
      { "text": "「家族なので、部長の煙草の時間から引きましょう」", "next": "negotiation_final_stage" }
    ]
  },

  "negotiation_final_stage": {
    "title": "口止めの条件",
    "retry": true,
    "text": "1日3時間の煙草休憩を3年分。同期が部長の時給で計算すると、ばかにできない額になった。\n\n専務は電卓を二度たたき直した。社長に見せられる数字ではない。「全額、払います。部長の給料から引きます」\n\n人事部長が足した。「ただし、他の社員には話さないでください」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「家族に隠し事はできません」と断る", "next": "win_overtime_pay" },
      { "text": "条件をのんで、お金を受け取る", "next": "small_union_success" },
      { "text": "「払わないなら、全部公開します」と脅す", "next": "evidence_backfire" }
    ]
  },

  "win_overtime_pay": {
    "title": "仲間を増やす",
    "retry": true,
    "text": "専務は渋い顔で、口止めの条件を下げた。煙草の時間の話を、外でされたくないらしい。\n\n桁の違う明細が、三人に配られた。隠し事はしないので、後輩が給湯室に貼った。\n\n仲間を増やしたい。でも、声をかけると、みんな目をそらす。\n\n定時で帰る人たちの中に一人だけ、部長に何も言われずに、毎日17時に消える人がいる。どうやっているのか、誰も知らない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "全社員に「会社を変えよう」とメールする", "next": "premature_expansion" },
      { "text": "定時で帰る人に、弟子入りする", "next": "union_step_in" },
      { "text": "仲間を六人集めて、仕事を止める", "next": "union_six_strike" }
    ]
  },

  "union_step_in": {
    "title": "部長の逆襲",
    "retry": true,
    "text": "師匠の教えは一つだった。「帰りたければ、先に仕事を全部取れ。仕事がなければ、部長は引き止められない」\n\nその教えを一人ずつに話すと、目をそらしていた人が顔を上げた。ひと月で、会員は20人になった。すると部長は、会員の机にだけ束を積み始めた。自分は早く帰る。\n\n社訓には、こうある。「一、残業は愛」。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "束を部長の机に返して、全員で定時に帰る", "next": "small_union_success" },
      { "text": "抜けたがる人に「家族だろ」と社訓で迫る", "next": "union_internal_conflict" },
      { "text": "「愛です！」と、部長の仕事を全員で奪って残る", "next": "company_reform_negotiation" }
    ]
  },

  "company_reform_negotiation": {
    "title": "「何を変えれば」",
    "retry": true,
    "text": "部長の仕事は、なくなった。20人の深夜の残業代だけが、積み上がった。\n\n専務が一人で来た。「もう勘弁してください。何を変えればいいんですか」\n\n何を変えてほしいのだろう。壁には、会社が自分で掲げた言葉がある。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [
      { "text": "「何も。社訓を全部、本気で守ってください」", "next": "union_live_at_office" },
      { "text": "「社訓に、2番を作ってください」", "next": "union_poster_reform" },
      { "text": "「まず残業から、少しずつ」", "next": "union_bargaining_breakdown" }
    ]
  },

  "union_live_at_office": {
    "title": "会社は家族",
    "retry": true,
    "text": "専務は喜んで帰った。\n\n一、会社は家族。家族は、同じ家に住むものだ。\n\nその晩、20人が布団を持って出社した。電気はつけっぱなし。深夜の割増は、本気でつく。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "部長の家に、20人で引っ越す", "next": "union_internal_conflict" },
      { "text": "やっぱり社訓は破って、家に帰る", "next": "union_dissolution" },
      { "text": "全員で会社に住み、住民票まで移す", "next": "union_recording_power" }
    ]
  },

  "union_recording_power": {
    "title": "朝礼",
    "retry": true,
    "text": "ひと月で、電気代と割増が、会社の通帳を食い尽くした。専務の机に、俺たちの住民票の写しがある。\n\n月曜の朝礼。全員が起立している。部長、専務、人事部長、会社の弁護士。\n\n手帳と、明細と、録音。内ポケットには、退職届。ひと月ここで暮らして分かった。何を守らせても、会社は俺たちの家にはならない。ゆうべ、布団を並べて20人全員で書いた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "録音だけ流して「もっと払え」と迫る", "next": "evidence_backfire" },
      { "text": "全部を一度に出して、全員で退職届を読む", "next": "company_wide_union" },
      { "text": "通帳が空の会社を、立て直すために残る", "next": "union_poster_reform" }
    ]
  },

  "company_wide_union": {
    "text": "録音の部長が怒鳴ると、本物の部長が「誰だ、うるさいな」と言った。全員が、部長を見た。\n\n20人分の退職届を読み終えるのに、社訓より長くかかった。\n\nその後のことは、定時で帰る人が教えてくれた。\n\n部長は、席の空いた朝礼で、一人で社訓を唱えている。声が小さいと言う人がいないので、何度もやり直しているらしい。\n\n専務は、誰の言うとおりにすればいいのか、分からなくなった。\n\n人事部長の机には、20人分の退職届が積まれた。\n\n会社の弁護士は、社訓を読み直して、黙って帰った。\n\n会社を出ると、20人はそれぞれの方向に歩いていった。最後まで隣にいたのは、同期と後輩だった。\n\n同期が囁く。「今週の土曜、何する？」\n\nしばらく考えて、笑ってしまった。休みの日に何をするのか、すぐには思いつかなかった。\n\n「海でも行くか。三人で」\n\n【グッドエンド：全員まとめて脱出】",
    "background": "/images/bg/beach.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": []
  },

  "union_info_leak": {
    "text": "返事の代わりに、部長が俺の机に来た。\n\n「組合、作るんだって？ 俺も入れてくれよw」\n\n誰が話したのかは、分からない。悪気はなかったのかもしれない。\n\n翌週、異動の紙が配られた。同期は県外の営業所。後輩は倉庫。俺は、一人だけの部屋になった。\n\n「組合とは関係ありません。人員の見直しです」と人事部長は言った。\n\nまだ、組合はできていなかった。規約も、名簿も、何も残していなかった。だから、関係があると言い返せるものも、何もなかった。\n\n【バッドエンド：情報漏洩で組合が潰される】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_solo_failure": {
    "text": "「組合を、作りたいんですが」\n\n「そうですか。他に、そうおっしゃる方は」\n\n「……俺だけです」\n\n手帳が閉じられた。それで終わりだった。\n\n巻き込んで、二人まで潰されたら申し訳ない。同期と後輩には、何も言えなくなった。\n\n給湯室の前を通ると、二人の話し声が聞こえた。\n\n「先輩、最近ずっと黙ってますね」\n\n「さあな。俺たちじゃ、頼りにならないんだろ」\n\nドアは、開けられなかった。\n\n【バッドエンド：一人で抱え込み組合が成立せず空回り】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_crushed_early": {
    "text": "「そうか、あの二人もか。悪いようにはしないよ」\n\nほっとして部屋を出た。\n\n夕方、部長に三人とも呼ばれた。\n\n「専務から聞いたぞ。会社に不満があるんだってなあ」\n\n相談したことは、そのまま部長に伝わっていた。\n\nその日から、俺たちの仕事だけが倍になった。ひと月後、後輩が辞め、同期も辞めた。\n\n廊下ですれ違うと、専務は今も、すまなそうに笑う。\n\n【バッドエンド：会社に先手を打たれて組合潰される】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "informal_group_failure": {
    "text": "「組合として、残業代の話をしに来ました」\n\n「規約を見せていただけますか」\n\n「……まだ、作っている途中です」\n\n「では、まだ組合ではなく、どなたかのご相談ですね。どなたの、ご相談ですか」\n\n人事部長は、手帳を開いた。\n\n後ろの二人を、組合員だとは言えなかった。まだ規約も名簿もない。言えば、二人だけが目を付けられる。\n\n「……俺の、相談です」\n\n「そうですか。では、個人のご相談として承ります」\n\n手帳が閉じられた。\n\n次の月、俺の評価だけが下がった。二人は何も言わなかった。俺も、何も言えなかった。家族会議は、それきり開かれていない。\n\n【バッドエンド：名前を言えなかった組合】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_legal_mistake": {
    "text": "「思ったより、話の分かる人だったな」と同期が言った。\n\n帰りの電車で、控えの紙を読み返した。いちばん下に、小さな字があった。\n\n「今後、残業代の請求はしません」\n\n隣で、後輩が眠っている。起こせなかった。\n\n【バッドエンド：法的知識不足で組合活動失敗】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "union_day_before",
          "text": "署名欄に、社訓を書いた。「お名前も、お願いします」と言われて、社訓の下に三人とも書いた。"
        },
        {
          "text": "三人とも、名前を書いた。早く部屋を出たかった。"
        }
      ]
    }
  },

  "union_dissolution": {
    "text": "「いったん、解散しよう」\n\n俺が言うと、同期は「そうか」とだけ言った。後輩は、何か言いかけて、うなずいた。\n\n人事部長に、解散すると伝えた。\n\n「賢明なご判断です」\n\n次の日から、部長は機嫌が良かった。\n\n「いやあ、一時はどうなるかと思ったよ。じゃあ、これ。三人で今日中な」\n\n机に、資料の束が置かれた。前より、ずっと厚い。\n\n一度あきらめた人間には、もう遠慮はいらないのだ。\n\n22時。三人で並んで、残業パンを食べた。誰も、あの規約の話はしなかった。\n\n【バッドエンド：会社の圧力に屈して組合解散】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "union_live_at_office",
          "text": "社訓を破って、家に帰った。久しぶりの布団で、よく眠れた。翌朝、三人だけが呼び出された。「社訓を破ったな。会を続けるなら、全員の評価を下げる」"
        },
        {
          "text": "紙飛行機は、部長の額に当たった。それから、空気はどんどん重くなった。"
        }
      ]
    }
  },

  "violent_confrontation": {
    "text": "人事部長の顔から、余裕が消えた。\n\n「わ、分かりました。謝ります。謝りますから」\n\n後輩が、顔を上げた。\n\n湯気の立つ茶が、床にこぼれた。\n\nすぐに手を離した。でも、もう遅かった。\n\n俺は解雇された。組合の委員長が人事部長につかみかかった。その話だけが会社に残り、残業代の話は消えた。\n\n後輩からメッセージが届いた。\n\n「俺のせいで、すみません」\n\n違う、と打った。送る前に、画面が涙で見えなくなった。\n\n【バッドエンド：暴力沙汰で解雇】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "union_read_payslip",
          "text": "三人の朗読を、人事部長は鼻で笑った。「後輩くん、声が小さいね。やり直し」。後輩の声が震えた。気づくと、俺は人事部長の胸ぐらをつかんでいた。"
        },
        {
          "text": "面談室の戸を開けるなり、胸ぐらをつかんだ。"
        }
      ]
    }
  },

  "union_split": {
    "text": "優しい言葉のつもりだった。\n\n後輩は「……はい」と答えて、しばらく俺の顔を見ていた。引き止めてほしかったのだと気づいたのは、ずっと後だ。\n\nひと月後、同期は主任になった。\n\n「悪いな」と同期は言った。「これ、今日中に頼む」\n\n部長の束が、同期の手を通って、俺の机に置かれた。\n\n組合員は、俺一人になった。一人では、もう組合とは呼べない。\n\n【バッドエンド：組合分裂で孤立無援】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_internal_conflict": {
    "text": "そのまま次の話に移ろうとしたとき、同期が、ゆっくり立ち上がった。\n\n「お前さ。今の言い方、部長にそっくりだぞ」\n\n返す言葉がなかった。\n\n後輩が、小さな声で「すみません」とくり返していた。謝らせたかったわけではない。\n\n次の集まりには、誰も来なかった。\n\n会社は、もう何もしてこなかった。する必要がなくなったのだ。\n\n組合を壊したのは、会社ではなかった。\n\n【バッドエンド：内部対立で組合崩壊】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "union_live_at_office",
          "text": "部長の家の居間に、20人分の布団を敷いた。眠れないと文句を言う部長に、俺は言った。「根性が足りないんですよ、根性が」"
        },
        {
          "ifPassed": "union_step_in",
          "text": "抜けたいという人に、社訓を突きつけた。「会社は家族。組合も家族だろ。家族は、抜けないぞ」。その人はうつむいた。"
        },
        {
          "text": "受けるふりをしに行った後輩は、30分で全部ばれて戻ってきた。「次は、うまくやってくれ」と俺は言った。"
        }
      ]
    }
  },

  "weak_union_settlement": {
    "text": "「では、その金額で」\n\n人事部長の返事は、早かった。早すぎた。もっと払うつもりで来ていたのだと、そのとき分かった。\n\n一人5万円。\n\n「まあ、ゼロよりはいいよな」と同期が言った。俺も、そう思うことにした。\n\n翌月の給料は、また元の額だった。\n\n「あれは、もう解決した話でしょう」\n\n人事部長は、三人の署名が入った紙を見せた。\n\n廊下で、違う部署の人が話していた。「組合作っても、5万円か」\n\n【バッドエンド：不利な和解で組合の威信失墜】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_verbal_promise": {
    "text": "翌月、一回目が振り込まれた。三人で、残業パンではない夕飯を食べた。\n\nその次の月、給料はまた元に戻っていた。\n\n「分割のお約束？ 書類は、ありますか」\n\n人事部長は、あの日と同じ笑顔だった。\n\nお願いしたのは、俺のほうだった。\n\n【バッドエンド：口約束の分割払い】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "evidence_backfire": {
    "text": "「払わなければ、これを公開します」\n\n部長の顔から、血の気が引いた。\n\n勝った、と思った。3秒くらいは。\n\n会社の弁護士が、静かに言った。\n\n「今のは、要求が通らなければ会社の評判を落とす、という意味ですか」\n\n「いや、それは……」\n\n「こちらも、録音しています」\n\n次の日から、話し合いは俺たちが会社を脅したかどうかの話になった。残業代の話は、もう誰もしない。\n\n正しいことを言う機会は、たしかに俺の手の中にあった。使い方を、一度だけ間違えた。\n\n【バッドエンド：切り札の使い方を間違える】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "premature_expansion": {
    "text": "「みんなで会社を変えましょう」\n\n呼びかけに、返事はほとんど来なかった。\n\n代わりに、部長が動いた。一人ずつ呼び出して、名前を聞いていく。\n\n「お前も、あいつらの仲間か？」\n\n「違います」\n\n「だよなあ」\n\n入ろうとしていた人たちは、次の日から俺たちを避けるようになった。目が合うと、怯えた顔をする。\n\n怒っていたのは、俺だけではなかったはずだ。ただ、怖いのも、俺だけではなかった。\n\n俺は、それを聞かずに走り出してしまった。\n\n【バッドエンド：拙速な拡大で管理職の反撃】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_six_strike": {
    "text": "月曜の朝、六人は席に着かなかった。会社の前に、並んで立った。\n\n窓から、残った社員がこちらを見ていた。六人分の仕事は、その人たちに回されていた。\n\n「あいつらのせいで、今日は帰れないなあ」\n\n部長は、そう言って席を回ったらしい。\n\n次の週、「抜けたい」という連絡が、続けて来た。\n\n六人とも、間違ったことをしたとは思っていない。ただ、机を見ていた人たちに、どうして黙っているのかを、誰も聞かなかった。\n\n【バッドエンド：六人のストライキ】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "small_union_success": {
    "text": "正しい明細をもらえるのは、三人だけになった。\n\n俺たちの机には、もう束が置かれない。17時に帰れる。タクシー代の心配もしなくていい。\n\n22時、忘れ物を取りに会社へ戻った。\n\nフロアの明かりがついていた。違う部署の新人が、一人でパンを食べながら画面に向かっている。\n\n「お疲れ様です」と、その子は笑った。「大丈夫です。もう少しなんで」\n\n残業代はいくらだ、とは聞けなかった。答えは知っている。\n\n「無理するなよ」\n\nそう言って、忘れ物を持って、帰った。\n\n【バッドエンド：三人だけの明細】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "union_step_in",
          "text": "全員で束を返して、17時に帰った。翌朝から、会員は若い順に呼び出された。一人ずつ抜けて、20人のうち17人がいなくなった。残ったのは、俺と同期と後輩の三人だった。"
        },
        {
          "text": "条件をのんだ。お金は、すぐに振り込まれた。"
        }
      ]
    }
  },

  "union_bargaining_breakdown": {
    "text": "「話し合いになりませんね」\n\n人事部長が書類をそろえた。その手つきが、どこかほっとして見えた。\n\n次の交渉の日は、なかなか決まらなかった。「担当者の都合がつかない」という返事が、何度も届く。\n\nふた月が過ぎた。同期は「まだやるのか」と言い、後輩は何も言わなくなった。\n\n会社は、俺たちが疲れるのを待っている。分かっているのに、怒る力がもう残っていない。\n\n部長が、机の横を通り過ぎた。\n\n「組合ごっこ、もう終わり？w」\n\n言い返す言葉は、あの日に全部使ってしまっていた。\n\n【バッドエンド：話し合いの席を失う】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "company_reform_negotiation",
          "text": "「少しずつ、ですね」と専務は喜んだ。その少しは、いつまでも始まらなかった。"
        },
        {
          "text": "部長は、最後まで聞かずに席を立った。"
        }
      ]
    }
  },

  "union_poster_reform": {
    "text": "明細から、残業代の行が消えた。\n\n「前は、少しはついてたよな」と、同期が言った。\n\n後輩が、貼り紙の前で足を止めた。\n\n「これ、俺たちが頼んだんすよね」\n\n【バッドエンド：貼り紙だけの改革】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "union_recording_power",
          "text": "残ると言うと、専務は涙ぐんだ。「では、さっそく改革します」\n\n翌月、廊下に貼り紙が出た。「残業禁止。土曜出勤禁止。飲み会禁止」\n\n17時に全員が打刻をして、席に戻った。仕事の量は、何も変わっていない。\n\n「全部、変えました」と専務が言った。本気で、そう思っている顔だった。\n\nもう一度話し合いを申し込むと、人事部長が出てきた。\n\n「残業も、土曜出勤も、飲み会も、もう禁止しました。ほかに、何か」"
        },
        {
          "text": "2番、と聞いて、専務は大きくうなずいた。「作詞は、得意です」\n\n翌月、廊下に貼り紙が出た。社訓の2番だった。「一、残業は禁止。一、土曜も飲み会も禁止」\n\n17時に全員が打刻をして、席に戻った。仕事の量は、何も変わっていない。\n\n「歌えるように、しました」と専務が言った。本気で、そう思っている顔だった。\n\nもう一度話し合いを申し込むと、人事部長が出てきた。\n\n「2番まで、守っています。ほかに、何か」"
        }
      ]
    }
  },

  "evidence_discovered": {
    "text": "「それは、何の写しですか」\n\n振り返ると、人事部長が立っていた。いつからそこにいたのか、分からない。\n\n「自分の、働いた時間です」\n\n「会社の情報ですよね。持ち出そうとしていた、ということになりますが」\n\n怒鳴られるほうが、まだよかった。\n\n会議室で、退職届の用紙を渡された。「大ごとにしたくないのは、お互い様でしょう」\n\n書いている間、廊下から部長の笑い声が聞こえた。\n\n自分が何時まで働いたか。それを知ろうとしただけだった。\n\n【バッドエンド：証拠集めがバレて退職勧告】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },
};
