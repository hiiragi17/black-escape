// このファイルは自動生成です。直接編集せず、story/*.yaml を直して npm run story:build を実行してください。

export interface Choice {
  text: string;
  next: string;
  /** この場面を通ってきたときだけ出す */
  ifPassed?: string;
  /** この場面を通ってきたときは出さない */
  unlessPassed?: string;
}

interface StoryNode {
  /** 場面の見出し。エンディングにはない */
  title?: string;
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
  "talk_to_boss_comment_break": {
    "title": "部長に呼ばれる",
    "text": "「なんですか」\n\n渋々部長の元へ行く。どうせいつもの無茶振りだ。\n\n自分はいつも遅れてくるくせに、社員の遅刻は許さない。出社したと思ったら、すぐ煙草休憩。仕事をしていないのに、部長職でいばり散らかしている。こんなんだから、この会社は良くならないんだよ。\n\n「夏の忘年会の準備、手伝ってやれ。あと、お前まだ書類提出してないぞ」\n\n夏の忘年会。何度聞いても、意味が分からない。\n\n「それから、これ。今日中にまとめろ」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「これ」を見る", "next": "receive_document_task" },
      { "text": "「自分の仕事が、まだ終わっていません」", "next": "refuse_boss_task" }
    ]
  },

  "talk_to_boss_ignore": {
    "title": "頭を下げる",
    "text": "「すみません、冗談です」\n\n頭を下げた。1時間以上も休憩していたのは、向こうなのに。\n\n「冗談ね。まあいい。ちょうどよかった」\n\n部長がニヤリと笑う。この笑顔を見るたびに、嫌な予感しかしない。\n\n「暇そうだから、これ。今日中にまとめろ」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「これ」を見る", "next": "receive_document_task" },
      { "text": "「暇ではないです」", "next": "refuse_boss_task" }
    ]
  },

  "receive_document_task": {
    "title": "14時に渡された資料",
    "text": "「……えっ」\n\n渡されたのは大量の資料。もう既に14時。定時まで後3時間だ。一人で作業したらどれくらい時間がかかってしまうか。\n\n「コピーは30部な。ホチキスの角度が違ったら、全部やり直し」\n\nそもそも他に暇そうな奴がいるのに、なんで既に仕事をしている人に依頼するんだ。おかしいだろ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「なぜ今日中なんですか？」", "next": "ask_boss_why" },
      { "text": "「わかりました……」", "next": "accept_task_reluctantly" },
      { "text": "「無理です」", "next": "refuse_boss_task" }
    ]
  },

  "ask_boss_why": {
    "title": "なぜ今日中なのか",
    "text": "「なぜ今日中なんですか？」\n\n「俺が今日中って言ったら、今日中なんだよ」\n\n「俺がカラスは白いと言ったら、白いんだ」\n\n理由になっていない。\n\n「みんな忙しいんだ。お前だけだぞ、そんなこと言うの」\n\n「俺の若い頃はな、3日寝ないで会社に泊まったもんだ。根性が足りないんだよ、根性が」\n\n部長は、山盛りの灰皿に煙草を押しつけた。\n\n部長の後ろで、暇そうな先輩社員がスマホを見ている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「……わかりました」", "next": "accept_task_reluctantly" },
      { "text": "「やっぱり無理です」", "next": "refuse_boss_task" }
    ]
  },

  "refuse_boss_task": {
    "title": "部長の誘いや命令を断る",
    "text": "部長の顔つきが、変わった。\n\n「……ふーん。お前、そういうスタンスなんだ」\n\n短く返されただけだったが、空気が凍るのが分かった。\n\n翌週から、部長の態度はあからさまに変わった。\n\n大事な会議には呼ばれない。評価面談では「協調性に欠ける」と書かれる。誰でもできる雑用ばかり押し付けられ、本来の仕事からは外された。同期も、部長の前では目を合わせなくなった。\n\n逆らったら、これだ。\n\n家に帰ってから、日付と、されたことを手帳に書いた。書いてみると、思っていたより多かった。\n\n最後の行に、明細の残業代の欄も、書き写した。\n\nおかしいのは、俺じゃない。文字にすると、それが分かった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "手帳を持って、弁護士に相談する", "next": "consult_lawyer_first" },
      { "text": "一人では勝てない。労働組合の作り方を調べる", "next": "research_union" },
      { "text": "労働基準監督署に相談する", "next": "labor_inspection" },
      { "text": "手帳を鞄に入れて、転職先を探す", "next": "job_hunt_start" }
    ]
  },

  "accept_task_reluctantly": {
    "title": "引き受けるしかない",
    "text": "自分に拒否権などあるわけがない。仕事を引き受けるしかなかった。\n\nその場を去ろうとすると、部長が後ろから声を掛けてくる。\n\n「お前今年で何歳だっけ」\n\n「……25歳っす」\n\n「あ〜そうなのか。お前もそんな若くないんだなw もうアラサーじゃんww」\n\nはっ？ 25でアラサー？ 40後半のおじさんに言われたくないんだが。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "よし殴ろう", "next": "punch_boss" },
      { "text": "適当に笑って誤魔化す", "next": "laugh_off_and_work" },
      { "text": "無視して仕事に戻る", "next": "ignore_age_remark" }
    ]
  },

  "laugh_off_and_work": {
    "title": "笑ってごまかす",
    "text": "「ははは……そうですね」\n\n適当に笑って誤魔化す。何か言い返したところで、ろくな目に合わないことはわかっている。\n\n「じゃあお前ちゃんとやれよ？」\n\nそう言い残して、部長はまた部屋を出ていく。何度目の煙草休憩だよ。お前がやれよ。\n\n喉まで出かかった言葉を押さえ付けて、書類を自分の机に運んだ。一人で終わりそうもない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "後輩の手も借りよう", "next": "ask_junior_for_help" },
      { "text": "同期の手も借りよう", "next": "ask_colleague_for_help" },
      { "text": "けど、一人でやるしかない", "next": "work_alone_midnight" }
    ]
  },

  "ignore_age_remark": {
    "title": "年齢いじりを無視する",
    "text": "聞こえなかったことにして、書類を自分の机に運んだ。\n\n「うわ、無視かよ。感じ悪いなあ」\n\n部屋中に聞こえる声だった。同期が、気まずそうに目をそらす。\n\n資料は、どう見ても一人で終わる量ではない。でも、今の空気で同期に頼むのは気が引けた。\n\n後輩だけが、心配そうにこちらを見ている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "誰も巻き込めない。一人でやろう", "next": "work_alone_suffer" },
      { "text": "後輩の手を借りよう", "next": "ask_junior_for_help" }
    ]
  },

  "ask_junior_for_help": {
    "title": "後輩に頼む",
    "text": "今年入ったばかりの新人で、気立てが良い。けれど少し要領が悪いこともあって、部長の使いっ走りにさせられていることが多い。今日は先ほどから、雑用ばかりしていた。少しくらい手を借りても大丈夫だろう。\n\n「ちょっと手を借りてもいいか？」\n\n「勿論っすよ。俺に出来ることなら」\n\nなんで部長の目の敵にされてるんだろうなあ。\n\n本当なら、他の暇そうな人に声を掛けても良かった。でも、あいつらは定時になった瞬間に帰るのだ。そしてそれに対して、部長は何も言わない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "後輩と二人で仕上げる", "next": "work_with_junior" },
      { "text": "同期にも声をかける", "next": "ask_colleague_for_help" },
      { "text": "やっぱり悪い。一人でやることにする", "next": "work_alone_suffer" }
    ]
  },

  "ask_colleague_for_help": {
    "title": "同期に頼む",
    "text": "「ちょっと、手伝ってくれないか？ この量は一人じゃ無理だ」\n\n同期は自分の仕事の手を止めて、こちらの資料を見た。\n\n「……またかよ、部長の無茶振り」\n\nそう言いながら、束を半分持っていく。後輩も寄ってきた。\n\n「俺もやりますよ」\n\n一人じゃないと思うだけで、少し気が楽になった。\n\n「終電が早いから、23時までな」と、同期が言った。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "やっぱり二人には帰ってもらう", "next": "work_alone_suffer" },
      { "text": "三人で仕上げる", "next": "work_with_junior" }
    ]
  },

  "work_with_junior": {
    "title": "0時前の提出",
    "text": "「できました……」\n\n結局0時前までかかって、部長に資料を提出する。\n\n「おお、やるじゃないか」\n\n部長が褒めるが、全く嬉しくない。残っているのは、もう俺と後輩だけだ。\n\nやっと終わった。これで帰れる。終電に間に合うかな……。そう考えていた時、驚くような言葉が部長から飛び出た。\n\n「よし。飲み行くか」\n\n……はっ？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "断固として断る", "next": "refuse_boss_task" },
      { "text": "仕方なく付き合う", "next": "attend_drinking_with_boss" },
      { "text": "「30分だけなら」と条件をつける", "next": "thirty_minutes_condition" }
    ]
  },

  "attend_drinking_with_boss": {
    "title": "朝まで続く飲み会",
    "text": "ここで断ったら面倒なことになる。俺は後輩と共に、渋々飲み会へ付き合った。\n\n昔の武勇伝をご機嫌に語られた後、なぜか入る説教タイム。\n\n「もっとお前頑張れよな〜。今日だってもっと早くできただろ」\n\n「俺の若い頃なんてもっと……」\n\n部長はネクタイを頭に巻いている。\n\n「おい、グラスが空いてるぞ。気が利かねえな」\n\nなんで俺は、夜遅くまで一生懸命働いた後、部長に説教をされないといけないのだろう。\n\n「なんだ、俺の酒が飲めないのか」\n\n隣で後輩が、注がれた酒を無理に飲み干した。\n\nグラスが空くそばから、部長がまた注ぐ。何杯目かで、後輩がテーブルに突っ伏した。\n\n「なんだ、もう潰れたのか。最近の若いのは弱いなあ」\n\n部長は笑いながら、今度は俺のグラスに瓶を傾けた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "反論する", "next": "refuse_boss_task" },
      { "text": "黙って聞く", "next": "listen_silently_to_lecture" },
      { "text": "席を立つ", "next": "mental_breakdown" }
    ]
  },

  "listen_silently_to_lecture": {
    "title": "後輩との帰り道",
    "text": "結局黙って聞き、空が明るくなる少し前に解散になった。部長は繁華街に消えていった。解散の頃には、後輩もなんとか歩けるようになっていた。とっくに電車がないため、後輩と一緒に歩いて帰ることにした。\n\n「先輩、今日もお疲れ様でした」\n\n「お疲れ。お前まで遅くまで付き合わせて、ごめんな」\n\n本当は心の中はボロボロだけど、後輩の前では先輩らしくいないと。\n\n「この会社、けっこう大変ですよね……」\n\n「まあ、どこの会社も大変だよ。お前は真面目だから大丈夫」\n\n本当は俺も限界なんだけど、後輩を不安にさせたくない。\n\n分かれ道まで来て、後輩が足を止めた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「こんな会社もう嫌だ」", "next": "tell_junior_the_truth" },
      { "text": "「いや、こんな会社辞めた方がいいよ」", "next": "tell_junior_to_quit" },
      { "text": "「お互い頑張ろうな」", "next": "parting_and_cry_then_jobhunt" }
    ]
  },

  "tell_junior_the_truth": {
    "title": "後輩に本音を話す",
    "text": "「……え？」\n\n「こんな会社、もう嫌だ」\n\n言うつもりはなかった。先輩らしくいるはずだったのに、一度こぼれたら止まらなかった。部長のこと。土曜出勤のこと。給料のこと。\n\n後輩は、黙って聞いていた。\n\n「俺も、全然もらえてないです」\n\nそれから、少しだけ笑った。\n\n「先輩も、嫌だったんですね。俺だけかと思ってました」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「一緒に転職活動しようか」", "next": "job_hunt_together" },
      { "text": "「二人で、労基に相談してみるか」", "next": "labor_inspection" }
    ]
  },

  "tell_junior_to_quit": {
    "title": "「辞めた方がいいよ」",
    "text": "「いや、こんな会社辞めた方がいいよ」\n\n後輩は、驚いた顔をした。それから、まっすぐ俺を見た。\n\n「先輩は、辞めないんですか」\n\nすぐには答えられなかった。\n\n人には言えるのに、自分のことになると、何ひとつ決めていなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「俺はいいんだよ」と笑う", "next": "health_breakdown" },
      { "text": "「……俺も、辞めるよ」", "next": "job_hunt_together" }
    ]
  },

  "parting_and_cry_then_jobhunt": {
    "text": "季節が変わる頃、俺は新しい会社にいた。退職届を出したときの部長の顔は、自分の記憶から消してしまった。\n\n初出勤の朝、携帯に後輩からメッセージが届いた。\n\n「俺も、次が決まりました」\n\n新しい人生の始まりだ。\n\n【グッドエンド：転職成功で新たな人生へ】",
    "background": "/images/bg/beach.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "junior_still_standing",
          "text": "引き返すと、後輩は驚いた顔をした。\n\n「どうした」と聞いた。\n\n「……本当は、全然大丈夫じゃないです」\n\n「知ってる。言ってくれて、よかった」\n\n後輩は少し黙ってから、言った。\n\n「もう少しだけ、ここにいてもいいですか」\n\n終電近くまで、並んで立っていた。帰るころには、後輩の手は鞄の紐から離れていた。"
        },
        {
          "ifPassed": "platform_apology",
          "text": "「はい。……六本目までに、かけます」\n\n後輩は小さく頭を下げて、歩いていった。\n\n後輩が角を曲がって見えなくなった。\n\nその瞬間、俺は泣き崩れた。\n\nずっと、限界だったのだ。頑張っている間は、気づかないふりをしていた。\n\nこの会社に居続けたら、きっと壊れていた。"
        },
        {
          "ifPassed": "junior_next_day",
          "text": "「辞めて、いいんすか」\n\n「いい。俺も、今日辞めた」\n\n後輩は小さく頭を下げて、歩いていった。\n\n後輩が角を曲がって見えなくなった。\n\nその瞬間、俺は泣き崩れた。\n\nずっと、限界だったのだ。頑張っている間は、気づかないふりをしていた。\n\nこの会社に居続けたら、きっと壊れていた。"
        },
        {
          "ifPassed": "job_hunt_together",
          "text": "「お互い頑張ろうな」\n\n「はい。……やっぱり、俺が先に行きます」\n\n後輩は小さく頭を下げて、歩いていった。\n\n後輩が角を曲がって見えなくなった。\n\nその瞬間、俺は泣き崩れた。\n\nずっと、限界だったのだ。頑張っている間は、気づかないふりをしていた。\n\nこの会社に居続けたら、きっと壊れていた。"
        },
        {
          "ifPassed": "resignation_day",
          "text": "「お互い頑張ろうな」\n\n「はい。先輩も」\n\n後輩は小さく頭を下げて、歩いていった。\n\n後輩が角を曲がって見えなくなった。\n\nその瞬間、俺は泣き崩れた。\n\nずっと、限界だったのだ。頑張っている間は、気づかないふりをしていた。\n\nこの会社に居続けたら、きっと壊れていた。"
        },
        {
          "text": "「お互い頑張ろうな」\n\n「はい。先輩も」\n\n後輩は小さく頭を下げて、歩いていった。\n\n後輩が角を曲がって見えなくなった。\n\nその瞬間、俺は泣き崩れた。\n\nずっと、限界だったのだ。頑張っている間は、気づかないふりをしていた。\n\nこの会社に居続けたら、きっと壊れていた。\n\n頑張ろうと言ったのは俺だ。何を、どこまで頑張ればいいのか、自分でも分からなかった。\n\nその日の昼、起きてすぐ、転職サイトに登録した。\n\n面接に三つ落ちて、四つ目で決まった。それから、退職届を出した。"
        }
      ]
    },
    "traces": {
      "at": 92,
      "lines": [
        {
          "ifPassed": "platform_apology",
          "text": "「今日は、一本目に乗れました」と続いていた。"
        },
        {
          "ifPassed": "junior_next_day",
          "text": "「今日は、一本目の電車に乗りました」と続いていた。"
        },
        {
          "ifPassed": "job_hunt_together",
          "text": "「長所は、忍耐力以外で書きました」と続いていた。"
        },
        {
          "ifPassed": "leave_full_day",
          "text": "「先輩が休んだ日、俺も休んでいいんだって思いました」と続いていた。"
        },
        {
          "ifPassed": "leave_half_day",
          "text": "「次の会社は、有休の理由を聞かれません」と続いていた。"
        },
        {
          "ifPassed": "resign_one_more_month",
          "text": "「教わったこと、次の会社でも使えそうです」とも書いてあった。"
        },
        {
          "ifPassed": "agent_waiting",
          "unlessPassed": "quick_offer",
          "text": "求人票の「残業あります」は、本当だった。ただ、20時には、もう誰もいない。"
        },
        {
          "ifPassed": "colleague_recording",
          "text": "同期からも、音声が届いていた。「お前、やればできるじゃん」。部長の口まねをした、同期の声だった。"
        },
        {
          "ifPassed": "colleague_stays",
          "text": "「俺も一社、受けてみるわ」。同期から、求人票の写真が届いた。"
        },
        {
          "ifPassed": "resign_phone_notebook",
          "text": "手帳は、引き出しにしまってきた。今日は、まだ何も書いていない。"
        },
        {
          "ifPassed": "junior_left_on_platform",
          "text": "駅のベンチの前を通るたび、あの朝の後輩を思い出す。"
        },
        {
          "ifPassed": "boss_called_company",
          "text": "前の会社からの電話は、あの10分が最後だったらしい。"
        },
        {
          "ifPassed": "job_own_terms",
          "text": "鞄には、求人票の裏に書いた三つが入っている。もう、書き足すことはなかった。"
        },
        {
          "ifPassed": "resign_call_first",
          "text": "次の会社の人が言っていた。「電話、一度も来ませんでしたよ」"
        },
        {
          "ifPassed": "quick_offer_window",
          "text": "電車の窓から、夜に見上げたあのビルが見えた。朝なのに、もう全部の明かりがついていた。"
        },
        {
          "ifPassed": "run_away_quickly",
          "text": "下げられた分の給料は、最後まで戻らなかった。それでも、次の給料日は楽しみだ。"
        },
        {
          "ifPassed": "listen_silently_to_lecture",
          "text": "もう、朝まで付き合わされることもない。"
        },
        {
          "ifPassed": "resignation_day",
          "text": "あの月の給与明細は、捨てずに取ってある。もう、見ても怖くない。"
        }
      ]
    },
    "closing": {
      "at": 92,
      "lines": [
        {
          "ifPassed": "offer_withdrawn",
          "text": "席に着くと、壁に残業時間の一覧が貼ってあった。先月の数字も、隠していなかった。"
        },
        {
          "ifPassed": "leave_half_day",
          "text": "12時になると、隣の人が立ち上がった。「お昼、行きましょう」。誰も、パソコンの前に残らなかった。"
        },
        {
          "ifPassed": "leave_full_day",
          "text": "机の端に、ノートがあった。誰の仕事を、誰が代わったか。全部、名前で書いてあった。"
        },
        {
          "ifPassed": "job_own_terms",
          "text": "自己紹介で、二回噛んだ。誰も、笑わなかった。"
        },
        {
          "text": "朝日が眩しい。深く息を吸った。"
        }
      ]
    }
  },

  "work_alone_midnight": {
    "title": "0時を回って",
    "text": "17時になった瞬間、いつもの数人が帰っていく。20時を過ぎて、最後の一人も帰った。\n\n時計は0時を回った。束は、まだ半分残っている。\n\n今出れば、終電に間に合う。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "朝までに仕上げる", "next": "work_alone_suffer" },
      { "text": "束を残して、終電で帰る", "next": "complain_to_colleague" }
    ]
  },

  "work_alone_suffer": {
    "text": "こんなことをやっていて、何の意味があるのだろう。\n\n昼前になって、ようやく出社してきた部長に資料を渡した。\n\n「ああ、これな。急ぎじゃなくなったわ」\n\n部長はそのまま、煙草休憩に出ていった。\n\n怒りはわいてこなかった。何も感じない。次の日も、その次の日も。\n\n心が、折れていた。\n\n【バッドエンド：過労で限界に達する】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "work_alone_midnight",
          "text": "1時を過ぎても、まだある。"
        },
        {
          "text": "一人で黙々と作業した。\n\n17時になった瞬間、いつもの数人が帰っていく。20時を過ぎて、最後の一人も帰った。0時を過ぎても終わらない。1時を過ぎても、まだある。"
        }
      ]
    }
  },

  "thirty_minutes_condition": {
    "text": "「30分〜？ 意味わからんこと言うなよな。じゃあもういい」\n\n部長は、俺の後ろを見た。\n\n「おい、お前付き合え」\n\n「は、はい……」\n\n震える声で連行される後輩。俺が残業に付き合わせたばっかりに。\n\nでも、ここから俺が行きますとは言えなかった。だって俺は、もう家に帰りたかったから。\n\nそして週明け。後輩は、メンタルの不調により退職してしまっていた。\n\n俺が、後輩を見捨てたんだ……。\n\n【バッドエンド：後輩を見捨てる】",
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

  "start": {
    "title": "片田舎の会社",
    "text": "ここは片田舎のとある会社。8時出社で20時退社がデフォルト。定時は17時。どうしようもない上司と訳のわからない人しかいない、変人の巣窟。給料は安く、残業時間は多い。なのに売上は伸びていないらしい。\n\n毎朝8時、全員起立で社訓を唱和する。「一、会社は家族。一、残業は愛。一、有給は甘え」。声が小さいと、最初からやり直しだ。\n\n同期が囁く。「今週土曜日も出勤だけど、そんな売上ないのに、何のために出社してるんだろうなあ」\n\n本当にそうだ。こんな会社、辞めてやりたい。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "そろそろ転職かなあ", "next": "consider_job_change" },
      { "text": "転職活動面倒だしなあ", "next": "procrastinate" },
      { "text": "専務に相談かなあ", "next": "consult_senmu" },
      { "text": "労働組合とかないのかなあ", "next": "union_route" }
    ]
  },

  "consider_job_change": {
    "title": "転職が頭をよぎる",
    "text": "このところずっと脳内にちらついていた。でもまだ3年経っていないのに転職なんてできるのだろうか。新卒で入ってまだ2年ちょっと。市場価値なんてそんなになさそうだ。けれどこのままこの会社にいても……。\n\nつい溜息を吐く。そんな時、部長に声を掛けられた。\n\n「おい！」\n\nようやく煙草休憩から帰ってきたようだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「なんですか」", "next": "talk_to_boss_comment_break" },
      { "text": "「えらく長い休憩でしたね」", "next": "sarcastic_reply" },
      { "text": "気がつかないフリをする", "next": "awkward_smile" }
    ]
  },

  "consult_senmu": {
    "title": "専務に相談してみるか",
    "text": "専務の席は、部長より奥にある。役職は上のはずだ。\n\n「残業のことで、少しご相談が」\n\n「残業ね。うん、大変だよなあ」\n\nそこへ、部長が煙草を手に戻ってきた。専務は、急に書類をめくり始めた。\n\n「……また今度、ゆっくり聞くよ」\n\n次の日、俺の机の束は、いつもより一つ多かった。\n\n給湯室で、同期が鼻で笑った。\n\n「そりゃそうだろ。あいつ、部長の言うがままじゃん」\n\n「将来あいつが社長になるだろうけど、何も変わらないどころか悪化しそうだよなあ」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「社内改革するしかないのか」", "next": "union_route" },
      { "text": "「やっぱり転職しかないかあ」", "next": "consider_job_change" },
      { "text": "「労基に相談してみるか」", "next": "labor_inspection" }
    ]
  },

  "awkward_smile": {
    "title": "聞こえないフリ",
    "text": "聞こえないフリをして、画面を見つめ続ける。\n\n「おい、聞こえてんだろ」\n\n足音が近づいてきて、椅子の背を軽く蹴られた。\n\n「お前、ちゃんとやれよ？」\n\nそれだけ言い残して、部長はまた部屋を出ていく。何度目の煙草休憩だよ。お前がやれよ。喉まで出かかった言葉を押さえ付けて、もう一度溜息をついた。\n\n今日も定時退社は無理そうだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "それでも、今日こそ定時で帰る", "next": "leave_on_time" },
      { "text": "諦めて残業する", "next": "eat_overtime_bread" },
      { "text": "同期に愚痴る", "next": "complain_to_colleague" }
    ]
  },

  "sarcastic_reply": {
    "title": "休憩への皮肉",
    "text": "「えらく長い休憩でしたね」\n\n思わず口から出てしまった。出ていったのは、1時間以上前だ。\n\n「……なんだそれは？」\n\n低い声で聞き返される。周りの手が止まった。同期は画面を見たまま、動かない。\n\n言い過ぎた。部長の機嫌を損ねたら、後が怖い。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「すみません、冗談です」と謝る", "next": "talk_to_boss_ignore" },
      { "text": "そのまま逃げる", "next": "run_away_quickly" }
    ]
  },

  "run_away_quickly": {
    "title": "会社を飛び出す",
    "text": "「待てよ！」\n\n背中で怒鳴り声を聞きながら、鞄をつかんで外に出た。仕事は机に広げたままだ。\n\n翌朝、人事部から呼び出された。\n\n「昨日の件は、職場放棄です。来月から給料を下げます。ここに署名を」\n\n「……理由を、聞いてもらえませんか」\n\n「理由なら、部長から聞いています」\n\n部長は1時間休憩しても、何も言われないのに。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "署名せずに、弁護士を探す", "next": "consult_lawyer_first" },
      { "text": "署名して、転職活動を始める", "next": "job_hunt_start" },
      { "text": "署名して、部長の下で働き続ける", "next": "mental_breakdown" }
    ]
  },

  "leave_on_time": {
    "title": "17時、席を立つ人たち",
    "text": "17時。いつもの数人が、当たり前のように席を立つ。\n\nあの人たちは絶対に定時で帰る。部長も、それには何も言わない。\n\nそれなら、俺が帰ってもいいはずだ。パソコンを閉じて鞄を持った。\n\n「おい、お前は帰るのか」\n\n煙草の匂いと一緒に、声が飛んできた。なんで俺だけなんだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「お先に失礼します」と言って帰る", "next": "leave_confidently" },
      { "text": "気が引けて、席に戻る", "next": "eat_overtime_bread" }
    ]
  },

  "leave_confidently": {
    "title": "明るいうちの帰り道",
    "text": "部長が後ろで何か言っていたが、聞こえないことにした。\n\n外は、まだ明るかった。明るいうちに会社を出たのは、いつ以来だろう。\n\nベンチに座って、今日もらった給与明細を開いた。\n\n残業代、110円。\n\n見間違いかと思って、もう一度見た。毎日3時間は残業している。土曜だって出ている。それで、110円。\n\nこれが普通なわけがない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "明細を持って、労働基準監督署に相談する", "next": "labor_inspection" },
      { "text": "このまま転職活動を始める", "next": "job_hunt_start" },
      { "text": "残してきた仕事が気になって、次の日からは残る", "next": "eat_overtime_bread" }
    ]
  },

  "eat_overtime_bread": {
    "title": "残業パン",
    "text": "17時、総務の机に段ボールが置かれる。残業パンだ。なぜ配られるのかは、誰も知らない。\n\n定時で帰る人たちも、一つずつ持っていく。\n\n俺が手を伸ばせるのは、仕事が切れた22時過ぎ。残っているのは、誰も選ばなかった味だけだ。\n\nぼそぼそして、うまくない。最後まで頑張った人ほど、まずいのを食べることになる。\n\nこの会社の残業代は、22時を過ぎないとつかない。定時は17時なのに。\n\nだから23時過ぎまで残っても、今月の残業代は110円だった。\n\n隣で同期が、同じパンをかじっている。もう、誰も笑わない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "23時まで続ける", "next": "taxi_home" },
      { "text": "同期に愚痴をこぼす", "next": "complain_to_colleague" }
    ]
  },

  "taxi_home": {
    "title": "自腹のタクシー",
    "text": "終電がなくなった。タクシーで帰るしかない。もちろん自腹だ。\n\nメーターが上がっていく。今月の給料では、とても足りない。\n\n働けば働くほど、金が減っていく。\n\n車窓の街の灯りが、ぼやけて見えた。疲れているんだな。明日も、8時出社だ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "今夜のうちに、転職サイトに登録する", "next": "job_hunt_start" },
      { "text": "会社と話し合う方法を調べる", "next": "research_union" },
      { "text": "考えるのをやめて、目を閉じる", "next": "procrastinate" }
    ]
  },

  "complain_to_colleague": {
    "title": "同期と愚痴",
    "text": "「部長、本当にひどいよな」\n\n「自分は1時間も煙草吸ってるくせにな」\n\n給湯室で、同期が声をひそめる。\n\n「しかも、今年はボーナスカットらしいぞ。赤字だからって」\n\n「じゃあ、この土曜出勤は何なんだよ」\n\n同期は答えなかった。いつもなら軽口で返してくるのに。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「一緒に転職活動しないか」", "next": "joint_job_hunting" },
      { "text": "「会社のほうを変えられないかな」", "next": "union_route" },
      { "text": "何も言わず、一人で転職活動を始める", "next": "job_hunt_start" }
    ],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "work_alone_midnight",
          "text": "次の日、残した束を見た部長に、全員の前で怒鳴られた。眠れた分、声がよく聞こえた。"
        },
        {
          "text": "同期の顔を見たら、言葉が止まらなくなった。"
        }
      ]
    }
  },

  "joint_job_hunting": {
    "title": "同期と転職の約束",
    "text": "同期と一緒に、転職活動を始めることにした。\n\n「お互い情報共有しような」\n\n「おう」\n\n求人は見つかる。でも、受けに行く日がない。土曜は出勤で、日曜は二人とも寝て終わった。\n\n「これ、いつ受けに行くんだよ」\n\n同期が笑った。その週のうちに、同期は求人を送ってこなくなった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "自分だけでも続ける", "next": "job_hunt_start" },
      { "text": "先に、休みが取れる会社に変えられないか調べる", "next": "research_union" },
      { "text": "自分も、また今度にする", "next": "procrastinate" }
    ]
  },

  "procrastinate": {
    "title": "また今度でいいや",
    "text": "履歴書を書いて、休みを取って、面接に行って。考えただけで疲れる。\n\nまた今度でいいや。\n\n次の日も、残業だった。17時に席を立つのは、いつもの数人だけだ。\n\n「お前ら、今週も土曜出勤な」\n\n「日曜があるだけ、ありがたく思え」\n\n部長が、煙草を手に通り過ぎていく。同期と目が合って、二人とも何も言わなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "残業は当たり前だと思うことにする", "next": "accept_overtime_daily" },
      { "text": "やっぱり、転職活動を始める", "next": "job_hunt_start" },
      { "text": "「労働組合とか、ないのかなあ」と同期に言ってみる", "next": "union_route" }
    ]
  },

  "accept_overtime_daily": {
    "title": "残業が当たり前になる",
    "text": "残業は当たり前。そう思うことにしたら、少し楽になった。\n\n毎晩23時まで仕事。夕食は残業パン。土日も気が休まらず、月曜の朝にはまた憂鬱が押し寄せる。\n\nそうして、半年が過ぎた。\n\n肩が凝る。頭痛も毎日だ。健康診断の結果には「要精密検査」とあった。\n\n病院は平日しか開いていない。休みたいと言えば、部長が何と言うかは分かっている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "今の仕事が落ち着いたら、病院に行く", "next": "health_breakdown" },
      { "text": "このままではまずい。転職活動を始める", "next": "job_hunt_start" },
      { "text": "検査の結果を持って、労働基準監督署に相談する", "next": "labor_inspection" }
    ]
  },

  "health_breakdown": {
    "text": "会社の廊下を歩いていたはずだった。\n\n気がつくと、白い天井が見えた。過労で倒れたのだと、医師が教えてくれた。\n\n「しばらく休養が必要です」\n\n枕元で携帯が鳴った。部長だった。\n\n「休む？ 困るなあ。で、あの資料はどこにある？」\n\n場所を答えた。答えてしまった。「助かった」と言って、電話は切れた。\n\n体調が戻る前に、退職することになった。俺がいなくなっても、会社は明日も8時に始まる。\n\n【バッドエンド：過労で体調崩して強制退職】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "punch_boss": {
    "text": "カッとなって、拳を振り上げた。思いっきり殴りつける。\n\n嫌な音と共に、部長が崩れ落ちた。\n\n部屋が静まり返った。誰も、俺に書類を持ってこなかった。ほんの数秒、気分がよかった。\n\n「おい、何やってんだお前！」\n\n即座に人事部に連れて行かれ、懲戒解雇が決まった。履歴に傷がついてしまった。\n\n「あー、やっちまった……」\n\nそう言いつつ、心は穏やかだった。\n\nもう二度と、あの会社に行かなくていいから。\n\nそう思えたのは、次の面接で、辞めた理由を聞かれるまでだった。\n\nどの会社でも、話はそこで終わった。\n\n貯金が底をついた夜、同期からメッセージが届いた。\n\n「お前の分、俺に回ってきたぞ」\n\n【バッドエンド：衝動的暴行で人生破綻】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "job_hunt_start": {
    "title": "書けない職務経歴書",
    "text": "職務経歴書の画面を開いて、手が止まった。\n\n「成果」の欄に、書けることが見つからない。毎日あれだけ働いているのに、何をしたのかと聞かれると答えられない。\n\nそれに、面接はどこも平日の昼間だ。\n\n転職は、時間のある人のためにできている。いちばん逃げたい人間が、いちばん逃げにくい。\n\nそれでも、登録のボタンを押した。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "有給休暇を申請する", "next": "paid_leave_request" },
      { "text": "誰にも言わず、深夜に書類を書く", "next": "job_hunt_in_secret" },
      { "text": "転職エージェントに頼る", "next": "agent_meeting" }
    ]
  },

  "paid_leave_request": {
    "title": "有休の理由",
    "text": "「有休？ 理由は」\n\n「私用です」\n\n「私用ってなんだよ。デートか？w」\n\n部長は申請書を、煙草の箱の下に敷いた。\n\n「別にいいけどさ。お前の分は、新人にやらせるから」\n\n離れた席で、後輩の肩が小さく動いた。\n\nあんたの煙草休憩の分は、誰がやってるんだろうな。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "後輩に任せて、休みを取る", "next": "leave_full_day" },
      { "text": "「午後だけ、休ませてください」", "next": "leave_half_day" },
      { "text": "「面接に行くんです」と、正直に話す", "next": "boss_finds_out" },
      { "text": "「じゃあ、いいです。俺がやります」", "next": "job_hunt_in_secret" }
    ]
  },

  "leave_full_day": {
    "title": "後輩の机に移った束",
    "text": "部長は、俺の机の束を、後輩の机に移した。\n\n「じゃあ、これ、お前な」\n\n「勿論っすよ」と、後輩は言った。俺のほうは、見なかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「悪い。頼む」と言って、休みを取る", "next": "first_interview" },
      { "text": "「半分は、今夜やっておく」と、束を半分戻す", "next": "interview_late" }
    ]
  },

  "leave_half_day": {
    "title": "午後だけの休み",
    "text": "「午後だけ？ じゃあ、午前中に全部終わるよな」\n\n束が、二つになった。\n\n12時を過ぎて、片方がまだ残っている。後輩が来て、残りに手をかけた。\n\n「やっときます。用事、あるんすよね」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「頼む」と言って、駅まで走る", "next": "first_interview" },
      { "text": "「いや、俺の分だ」と、終わらせてから走る", "next": "interview_late" }
    ]
  },

  "interview_late": {
    "title": "10分の遅れ",
    "text": "自分の分は、終わらせてきた。駅から走ったが、約束には10分遅れた。\n\n「お仕事でしたか」\n\n「はい」\n\n「お休みを取られたと、伺っていましたが」\n\n答えに詰まった。口にすると、おかしな話だった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「いつものことなんです」と打ち明ける", "next": "interview_honest" },
      { "text": "「仕事を、途中で置いてこられなくて」と答える", "next": "interview_rejected" }
    ]
  },

  "job_hunt_in_secret": {
    "title": "深夜の応募と、ホームの後輩",
    "text": "23時に会社を出て、帰ってから書類を書く。3時に送信して、6時半に起きる。\n\n届くのは「慎重に選考を重ねた結果」で始まるメールばかりだった。18通目で、数えるのをやめた。\n\nある朝、駅のホームのベンチに、後輩が座っていた。\n\n電車が来て、扉が開いて、閉まった。後輩は立ち上がらなかった。\n\n「おい、乗らないのか」\n\n「あ、先輩。大丈夫っす。次のに乗るんで」\n\nその言い方で分かった。もう何本も、見送っている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "隣に座って、後輩の話を聞く", "next": "junior_confession" },
      { "text": "「遅れるなよ」とだけ言って、本命の一社に絞る", "next": "junior_left_on_platform" },
      { "text": "眠る時間を削って、応募の数を増やす", "next": "job_hunt_sleepless" }
    ]
  },

  "junior_left_on_platform": {
    "title": "昼前に来た後輩",
    "text": "扉が閉まった。窓の外で、後輩はまだ座っていた。\n\n会社に着いても、後輩の席は空いたままだった。来たのは、昼前だった。\n\n「寝坊か？ いいご身分だな」\n\n部長の声に、後輩は「すみません」とだけ言った。\n\n朝、駅にいたことは、俺しか知らない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "昼休みに、後輩へ求人票を見せる", "next": "job_hunt_together" },
      { "text": "黙って、自分の画面に目を戻す", "next": "first_interview" }
    ]
  },

  "job_hunt_sleepless": {
    "title": "宛名",
    "text": "4時に送って、6時半に起きる。一週間で、12社に出した。\n\n昼休みに、返事が一通だけ来ていた。\n\n「宛名が、別の会社のお名前になっているようです」\n\n読み返すと、ほかの三通も同じだった。\n\n「よろしければ、直したものをお送りください」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "悪いのは宛名だけだ。今夜のうちに、全部送り直す", "next": "job_search_burnout" },
      { "text": "今夜は寝て、この一社だけ、明日書き直す", "next": "first_interview" }
    ]
  },

  "agent_meeting": {
    "title": "よく笑う担当者",
    "text": "エージェントの担当者は、よく笑う人だった。\n\n「お客様なら、来週にも決まりますよ」\n\n画面に出た求人は、今より月給が4万円高い。小さな字で、固定残業代80時間分を含む、とある。\n\n「皆さん、ここは気にされないです」\n\n来週。その言葉が、頭の中で何度も鳴った。来週には、あの部屋に行かなくてよくなる。\n\n「早い者勝ちなので、今日お返事をいただけると」\n\n「もう一社、あるにはあります」\n\n担当者は、二枚目を後ろから出した。給料は、今と同じ。残業は「あります」とだけ書いてある。返事が来るのは、ひと月先だ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "決まるのが早いほうで、まず話を聞く", "next": "quick_offer" },
      { "text": "ひと月待つほうに、応募する", "next": "agent_waiting" },
      { "text": "どちらにも返事をせず、譲れない条件を紙に書く", "next": "job_own_terms" }
    ]
  },

  "agent_waiting": {
    "title": "返事を待つひと月",
    "text": "半月たっても、返事は来なかった。その間に、後輩は二回、会社に泊まった。俺は、二回とも先に帰った。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "もう半月、待つ", "next": "first_interview" },
      { "text": "念のため、来週決まるほうにも電話しておく", "next": "quick_offer" }
    ]
  },

  "job_own_terms": {
    "title": "譲れないもの",
    "text": "もらった求人票の裏に、書いてみた。\n\n休みの日は、休めること。\n\n残業した分は、払われること。\n\n三つ目が、なかなか出てこなかった。駅を二つ過ぎてから、書いた。\n\n人を、笑わないこと。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "この三つを持って、別の会社の面接に行く", "next": "first_interview" },
      { "text": "紙は持ったまま、来週決まるほうにも応募する", "next": "quick_offer" }
    ]
  },

  "first_interview": {
    "title": "平日の昼の面接",
    "text": "平日の昼間に、会社の外にいる。それだけで、悪いことをしている気がした。\n\n面接の部屋は静かだった。向かいに座った二人は、書類を丁寧に読んでから顔を上げた。\n\n「今の会社を辞めたい理由を、教えてください」\n\n用意してきた答えがある。成長できる環境で、新しいことに挑戦したい。何度も練習した。\n\nけれど鞄の中には、給与明細が入っている。毎日3時間は残業して、それで、あの給料だ。これは、出していいものなのだろうか。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "練習したとおりに答える", "next": "interview_rehearsed" },
      { "text": "鞄から、明細を取り出す", "next": "interview_honest" }
    ],
    "arrival": {
      "at": 37,
      "lines": [
        {
          "ifPassed": "covered_for_junior",
          "text": "昨日の朝から眠っていない。駅の階段を、手すりにつかまって上がってきた。"
        },
        {
          "ifPassed": "stand_up_together",
          "text": "駅で後輩と別れた。「行ってきます」の声が、まだ耳に残っている。"
        },
        {
          "ifPassed": "junior_sent_home",
          "text": "今朝、後輩は電車に乗れただろうか。"
        },
        {
          "ifPassed": "junior_left_on_platform",
          "text": "今朝は、ホームのベンチを見ないようにして来た。"
        },
        {
          "ifPassed": "job_hunt_sleepless",
          "text": "昨日は、久しぶりに寝た。宛名は、三度確かめた。"
        },
        {
          "ifPassed": "boss_finds_out",
          "text": "「どこも取らないってw」。部長の笑い声が、駅に着くまで離れなかった。"
        },
        {
          "ifPassed": "leave_full_day",
          "text": "後輩の「勿論っすよ」が、駅に着くまで離れなかった。"
        },
        {
          "ifPassed": "leave_half_day",
          "text": "駅まで走ったので、まだ息が切れている。昼は、食べていない。"
        },
        {
          "ifPassed": "agent_waiting",
          "text": "案内は、ひと月待ってやっと届いた。求人票の角が、丸くなっていた。"
        },
        {
          "ifPassed": "job_own_terms",
          "text": "電車の中で、求人票の裏の三つを読み返してきた。"
        }
      ]
    }
  },

  "interview_rehearsed": {
    "title": "練習した答え",
    "text": "「……新しいことに、挑戦したいと思いました」\n\n噛まずに言えた。それなのに、面接官は少し困ったように笑った。\n\n「うちの仕事は、今の会社とあまり変わりませんよ。それでも、ですか」\n\n言葉に詰まった。\n\n「もしよければ、本当のところを聞かせてください」\n\n責める口調ではなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「それだけです」と言い張る", "next": "interview_rejected" },
      { "text": "「残業代が、これだけなんです」と打ち明ける", "next": "interview_honest" }
    ]
  },

  "interview_rejected": {
    "title": "不採用のメール",
    "text": "不採用のメールは、次の日に届いた。\n\n会社の悪口を言わなかった。正しく答えたはずだった。でも、本当のことは何も言わなかった。\n\n「おい、昨日はゆっくり休めたか？」部長が、煙草の匂いをさせて通り過ぎる。「その分、今日は残れよ」\n\n机の下で、携帯が震えた。前に登録だけしていた、別の会社からだった。\n\n「面接なしでも大丈夫です。人が足りないので、すぐ来てほしいんです」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "話を聞いてみる", "next": "quick_offer" },
      { "text": "しばらく応募は休んで、仕事に集中する", "next": "job_search_burnout" }
    ]
  },

  "quick_offer": {
    "title": "早すぎる内定",
    "text": "話は、驚くほど早く進んだ。\n\n「内定です。ぜひ来週から。書類はあとで構いませんので」\n\nやっと終わる。膝から力が抜けた。\n\nそれなのに、引っかかる。労働時間を尋ねると、担当者は笑った。「うちは家族みたいな会社なんで、細かいことは入ってから」\n\nその夜、会社の前を通ってみた。22時を過ぎて、窓には全部、明かりがついていた。\n\n見なかったことにもできる。ここより悪い会社なんて、あるわけがないのだから。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "夜の窓のことを、担当者に聞く", "next": "quick_offer_window" },
      { "text": "働く条件を、書面で出してほしいと頼む", "next": "offer_withdrawn" }
    ]
  },

  "quick_offer_window": {
    "title": "たまたま",
    "text": "「ああ、あの日はたまたまですよ」\n\n担当者は、すぐに答えた。「入る頃には、落ち着いてます」\n\nほっとした。ほっとしたかったのだと思う。\n\n「給料は、今より4万円上げます。ただ、お返事は今日中に。ほかの方にも、声をかけているので」\n\n求人の画面を、もう一度開いた。「急募」の文字の横に、載せ始めた日が書いてある。去年の日付だった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "月4万円上がる。半年だけと決めて、承諾する", "next": "another_black_company" },
      { "text": "返事を延ばして、条件を書面でもらう", "next": "offer_withdrawn" }
    ]
  },

  "offer_withdrawn": {
    "title": "消えた内定",
    "text": "「そこまで細かい方だと、うちには合わないかもしれませんね」\n\n内定は、その日のうちになくなった。\n\nまた最初からだ。あと何回、同じ書類を書けばいいのだろう。\n\n危ない会社に入らずに済んだのだ。そう思おうとした。\n\n受信箱には、最初に登録したサイトから、別の会社の面接の案内が届いていた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "残業のことだけは、最初に聞く", "next": "interview_honest" },
      { "text": "条件の話は、内定が出てからにする", "next": "interview_no_questions" }
    ]
  },

  "interview_no_questions": {
    "title": "「ご質問はありますか」",
    "text": "次の面接では、何も聞かなかった。\n\n「ご質問はありますか」\n\n「いえ、ありません」\n\n面接官は、書類から顔を上げた。\n\n「前の会社で、何かありましたか。聞いてはいけないと、思っているように見えたので」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「何もありません」と答える", "next": "job_search_burnout" },
      { "text": "鞄から、明細を取り出す", "next": "interview_honest" }
    ]
  },

  "interview_honest": {
    "title": "給与明細を見せる",
    "text": "見せてくれたのは、去年の残業時間の一覧だった。いい数字ばかりではなかった。隠していないことだけが分かった。\n\n3日後、内定の通知と、働く条件の書かれた書面が届いた。給料は、今とほとんど変わらない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "受けると返事をして、退職届を書く", "next": "resignation_day" },
      { "text": "同期と後輩の顔が浮かび、返事を待ってもらう", "next": "offer_hesitation" }
    ],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "interview_no_questions",
          "text": "そう聞かれて、もう黙っていられなかった。\n\n「これが、今の会社の残業代です」\n\n明細を机に置いた。声が震えて、最後のほうは言葉にならなかった。\n\n面接官の一人が、長いこと数字を見ていた。\n\n「残業のことを聞くと、嫌な顔をする会社もあるでしょう」と、その人は言った。「うちは、聞かれないほうが怖いです」"
        },
        {
          "ifPassed": "offer_withdrawn",
          "text": "別の会社の、面接の部屋だった。今度は、最初に聞くと決めていた。\n\n「残業代は、全部出ますか」\n\n「……今の会社は、出ないんですか」\n\n「これが、今の会社の残業代です」\n\n明細を机に置いた。声が震えて、最後のほうは言葉にならなかった。\n\n面接官の一人が、長いこと数字を見ていた。\n\n「残業のことを聞くと、嫌な顔をする会社もあるでしょう」と、その人は言った。「うちは、聞かれないほうが怖いです」"
        },
        {
          "ifPassed": "interview_late",
          "text": "10分の遅れを、責める人はいなかった。\n\n「これが、今の会社の残業代です」\n\n明細を机に置いた。声が震えて、最後のほうは言葉にならなかった。\n\n面接官の一人が、長いこと数字を見ていた。\n\n「うちも、立派な会社ではないんです」と、その人は言った。「5年前に、一人倒れました。それから変えました。全部ではないけれど」"
        },
        {
          "ifPassed": "leave_half_day",
          "text": "もう、練習した答えは出てこなかった。\n\n「これが、今の会社の残業代です」\n\n明細を机に置いた。声が震えて、最後のほうは言葉にならなかった。\n\n面接官の一人が、長いこと数字を見ていた。\n\n「お昼は、食べられましたか」と、その人は言った。「うちは、忙しい日でも、昼だけは席を立たせています。前に、一人倒れたので」"
        },
        {
          "ifPassed": "boss_finds_out",
          "text": "もう、練習した答えは出てこなかった。\n\n「これが、今の会社の残業代です」\n\n明細を机に置いた。声が震えて、最後のほうは言葉にならなかった。\n\n面接官の一人が、長いこと数字を見ていた。\n\n「ここへ来ることを、会社の方は」\n\n「笑われました」\n\nその人は、笑わなかった。"
        },
        {
          "ifPassed": "leave_full_day",
          "text": "「今日のお仕事は、どなたが」\n\n「……後輩が」\n\n隠さずに、鞄を開けた。\n\n「これが、今の会社の残業代です」\n\n明細を机に置いた。声が震えて、最後のほうは言葉にならなかった。\n\n面接官の一人が、長いこと数字を見ていた。\n\n「うちも、誰かが休めば、誰かの机に載ります」と、その人は言った。「ただ、載せた分は、ここに書くようにしています」"
        },
        {
          "ifPassed": "agent_waiting",
          "text": "もう、練習した答えは出てこなかった。\n\n「これが、今の会社の残業代です」\n\n明細を机に置いた。声が震えて、最後のほうは言葉にならなかった。\n\n面接官の一人が、長いこと数字を見ていた。\n\n「『残業あります』とだけ書いたのは、私です」と、その人は言った。「数字を書いたら、誰も来ないと思って」"
        },
        {
          "ifPassed": "job_own_terms",
          "text": "もう、練習した答えは出てこなかった。\n\n「これが、今の会社の残業代です」\n\n明細を机に置いた。声が震えて、最後のほうは言葉にならなかった。\n\n面接官の一人が、長いこと数字を見ていた。\n\n求人票の裏を見せた。三つ目の所で、その人の指が止まった。\n\n「人を、笑わないこと。……これは、数字では見せられませんね」"
        },
        {
          "ifPassed": "covered_for_junior",
          "text": "「眠れていますか」と、先に聞かれた。\n\n「これが、今の会社の残業代です」\n\n明細を机に置いた。声が震えて、最後のほうは言葉にならなかった。\n\n面接官の一人が、長いこと数字を見ていた。\n\n俺の長所の欄にも、忍耐力とは書いていない。\n\n「長所の欄に、忍耐力と書かない方は、久しぶりです」と、その人は言った。「前は、うちもそれで選んでいました。5年前に、一人倒れるまで」"
        },
        {
          "ifPassed": "job_hunt_together",
          "text": "もう、練習した答えは出てこなかった。\n\n「これが、今の会社の残業代です」\n\n明細を机に置いた。声が震えて、最後のほうは言葉にならなかった。\n\n面接官の一人が、長いこと数字を見ていた。\n\n俺の長所の欄にも、忍耐力とは書いていない。\n\n「長所の欄に、忍耐力と書かない方は、久しぶりです」と、その人は言った。「前は、うちもそれで選んでいました。5年前に、一人倒れるまで」"
        },
        {
          "text": "もう、練習した答えは出てこなかった。\n\n「これが、今の会社の残業代です」\n\n明細を机に置いた。声が震えて、最後のほうは言葉にならなかった。\n\n面接官の一人が、長いこと数字を見ていた。\n\n「うちも、立派な会社ではないんです」と、その人は言った。「5年前に、一人倒れました。それから変えました。全部ではないけれど」"
        }
      ]
    }
  },

  "offer_hesitation": {
    "title": "主任への引き止め",
    "text": "返事の期限は、1週間。\n\n3日目の夕方、部長に会議室へ呼ばれた。机の上に、俺の職務経歴書があった。会社の複合機に、一枚残っていたらしい。\n\n「来月から、お前を主任にしてやるよ」\n\n「……はっ？」\n\n「25で主任だぞ。早いほうだろ。お前が上に立てば、新人の仕事も減らしてやれるんじゃないか」\n\nそう思ったのに、すぐには断れなかった。俺が残れば、二人を守れるのかもしれない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「二人の残業を減らしてくれるなら」と条件を付ける", "next": "raise_promise" },
      { "text": "求人票の裏の三つを、思い出す", "next": "raise_own_terms", "ifPassed": "job_own_terms" },
      { "text": "「いえ、辞めます」と、退職届を書く", "next": "resignation_day" }
    ],
    "arrival": {
      "at": 146,
      "lines": [
        {
          "ifPassed": "refuse_boss_task",
          "text": "「協調性に欠ける」と、俺の評価に書いたのは、誰だよ。"
        },
        {
          "text": "いつも後輩に雑用を押し付けているのは、誰だよ。"
        }
      ]
    }
  },

  "raise_own_terms": {
    "title": "書いていない言葉",
    "text": "休みの日は、休めること。残業した分は、払われること。人を、笑わないこと。\n\n主任という言葉は、どこにも書かなかった。\n\n「で、どうすんだよ」と部長が言った。胸のポケットで、煙草の箱がふくらんでいる。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「その三つを、約束してもらえますか」", "next": "raise_promise" },
      { "text": "「辞めます」と、退職届を書く", "next": "resignation_day" }
    ]
  },

  "raise_promise": {
    "title": "「約束する」",
    "text": "「いいよ、いいよ。約束する」\n\n部長は、最後まで聞かずに言った。\n\n「減らした分は、誰がやるんですか」\n\n「そこを考えるのが、主任だろ」\n\n肩を叩かれた。入社してから、初めてのことだった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "俺が引き受ければ、二人は帰れる。主任になる", "next": "promised_raise" },
      { "text": "「それなら、辞めます」と、退職届を書く", "next": "resignation_day" }
    ]
  },

  "boss_finds_out": {
    "title": "部長に知られる",
    "text": "「面接〜？」\n\n部長は、部屋中に聞こえる声で笑った。\n\n「お前、25だろ。そんな若くないぞ。どこも取らないってw」\n\nそれから、急に声を低くした。\n\n「この業界は狭いからな。俺が電話を一本かけたら、終わりだぞ」\n\n誰も顔を上げない。同期だけが、机の下で携帯をこちらに向けていた。\n\n録音している。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「すみませんでした」と謝る", "next": "boss_forgives" },
      { "text": "「面接には行きます」と告げる", "next": "first_interview" },
      { "text": "同期の録音を持って、弁護士を探す", "next": "consult_lawyer_first" }
    ]
  },

  "boss_forgives": {
    "title": "「分かればいいんだよ」",
    "text": "「分かればいいんだよ」\n\n部長は機嫌よく、煙草を持って出ていった。\n\nその日は、誰も怒鳴られなかった。17時を過ぎても、新しい束は来ない。\n\n謝っただけで、こんなに静かになるのか。\n\n携帯には、面接の案内が残っている。返事の期限は、今日だ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "廊下に出て、「伺います」と電話をかける", "next": "first_interview" },
      { "text": "落ち着いてから、また探そう。今回は断る", "next": "job_search_burnout" }
    ]
  },

  "junior_confession": {
    "title": "後輩の本音",
    "text": "また一本、電車が出ていった。始業まで、あと30分。\n\n「入ってすぐの頃、先輩が言ってくれたじゃないですか。そのうち慣れるよって」\n\n覚えていなかった。\n\n「だから、慣れないのは、俺の要領が悪いからだと思ってました」\n\n後輩は笑おうとして、やめた。\n\n「先輩は、慣れましたか」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「慣れてない。一緒に転職活動しようか」", "next": "job_hunt_together" },
      { "text": "「今日は休め。部長には、俺が言っておく」", "next": "junior_sent_home" },
      { "text": "「俺は、慣れたよ」と笑ってみせる", "next": "told_junior_to_endure" }
    ]
  },

  "junior_sent_home": {
    "title": "休んだ分",
    "text": "「新人、休み？ いい身分だなあ」\n\n部長は、後輩の机にあった束を、俺の机に移した。\n\n夜、後輩からメッセージが届いた。\n\n「今日はすみませんでした。明日は行きます」\n\n今日は休ませた。でも、明日の朝も、後輩はあのホームに座るのだろう。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「謝るな。それより、一緒に次を探さないか」と返す", "next": "job_hunt_together" },
      { "text": "「無理するなよ」と返して、自分の面接の準備をする", "next": "first_interview" }
    ]
  },

  "job_hunt_together": {
    "title": "後輩と履歴書を見せ合う",
    "text": "日曜の昼、ファミレスで、後輩と履歴書を見せ合うようになった。\n\n「長所、忍耐力って書いたんですけど」\n\n「やめとけ。ろくなことに使われない」\n\n後輩が声を出して笑うのを、初めて聞いた。\n\nひと月後、二人の面接が同じ日に決まった。\n\nその日の朝、部長が煙草を手に言った。「今日中の資料があるから、お前ら二人残れ。朝までには終わるだろ」\n\n後輩が、机の下で面接の案内を折りたたむのが見えた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「俺が二人分やります」と手を挙げる", "next": "covered_for_junior" },
      { "text": "「二人とも、面接があります」と言う", "next": "stand_up_together" }
    ]
  },

  "stand_up_together": {
    "title": "二人で「面接があります」",
    "text": "「面接〜？ 二人そろって？」\n\n部長は笑った。誰かが一緒に笑うのを待っているような間があった。誰も笑わなかった。\n\n「いいのか、お前。先輩に流されて。後悔するぞ」\n\nいつもなら「は、はい」と答えるはずだった。\n\n後輩は、立ち上がった。\n\n「行ってきます」\n\n声は震えていた。でも、鞄を持つ手は止まらなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "俺も鞄を持ち、面接に向かう", "next": "first_interview" },
      { "text": "後輩だけを行かせて、俺は残る", "next": "covered_for_junior" }
    ]
  },

  "covered_for_junior": {
    "title": "二人分の仕事",
    "text": "後輩を送り出し、俺の面接は、次の日の昼に延ばしてもらった。\n\n一人になったフロアで、二人分の仕事をした。始発の頃、メッセージが届いた。\n\n「面接、うまく話せませんでした。でも、行けてよかったです。次は俺が代わります」\n\n画面を何度も読み返した。\n\n昼から、俺の面接だ。昨日の朝から眠っていない。目の奥が熱く、床が少し傾いて見える。\n\n遅れて出社してきた部長が、俺の机に新しい束を置いた。\n\n「お前、やればできるじゃん。今日もできるよな」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "これだけ終わらせてから、と椅子に座り直す", "next": "health_breakdown" },
      { "text": "束をそのままにして、面接へ向かう", "next": "first_interview" }
    ]
  },

  "resignation_day": {
    "title": "退職届を出す",
    "text": "「なんだこれは」\n\n部長は、退職届に触ろうともしなかった。\n\n「お前が抜けたら、誰が困ると思ってんだ。同期か？ 新人か？」\n\nずるい言い方だと思った。ずるいのに、足が動かない。\n\n雇用の期間が決まっていなければ、申し入れから2週間で辞められる。民法にそう書いてある。何度も読んで、覚えた。\n\nそれだけ言って、部長は煙草休憩に出ていった。\n\n人事には、朝のうちに退職の手続きの書類を出した。\n次の会社の名前を書く欄も、埋めた。\n\n後輩が、机の上の退職届を見ていた。来月から、俺の机の仕事も、あの机に移る。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "退職届を机に置き、最後の日まで働く", "next": "resign_phone_threat" },
      { "text": "ひと月あれば、後輩に全部教えられる。辞める日を延ばす", "next": "resign_one_more_month" }
    ],
    "arrival": {
      "at": 146,
      "lines": [
        {
          "ifPassed": "leave_half_day",
          "text": "「また午後だけ、とか言うなよ。受け取らないからな」"
        },
        {
          "ifPassed": "boss_finds_out",
          "text": "「どこも取らないって言ったよな。……どこだよ、取ったの」"
        },
        {
          "ifPassed": "interview_late",
          "text": "「受け取らないからな。みんなに迷惑がかかるだろ」"
        },
        {
          "ifPassed": "leave_full_day",
          "text": "「お前の分は、全部こいつがやるんだぞ。有休のときみたいにな」"
        },
        {
          "ifPassed": "talk_to_boss_comment_break",
          "text": "「受け取らないからな。あと、夏の忘年会の準備、終わってないぞ」"
        },
        {
          "text": "「受け取らないからな。みんなに迷惑がかかるだろ」"
        }
      ]
    }
  },

  "resign_phone_threat": {
    "title": "電話を一本",
    "text": "「次の会社、どこだよ。電話して、よーく話しといてやるよ」\n\n部長は、もう携帯を手に持っていた。\n\n誰も、顔を上げない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「言いません」とだけ答えて、仕事に戻る", "next": "boss_called_company" },
      { "text": "廊下に出て、次の会社に自分から先に電話する", "next": "resign_call_first" },
      { "text": "手帳を開いて、今の言葉を書く", "next": "resign_phone_notebook", "ifPassed": "refuse_boss_task" },
      { "text": "同期が、自分の携帯を机に置く", "next": "colleague_recording", "ifPassed": "boss_finds_out" }
    ]
  },

  "boss_called_company": {
    "title": "10分の電話",
    "text": "夕方、次の会社から着信があった。廊下に出て、折り返した。\n\n「入社の日の、持ち物のご連絡です。それと」\n\n電話の向こうの人は、少し言いにくそうにした。\n\n「今の会社の方から、お電話がありました。あなたのことを、10分ほど」\n\n足元が冷たくなった。あの欄だ。\n\n「明細を見せてくださった理由が、よく分かりました。入社の日、お待ちしています」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "席に戻って、最後の日まで働く", "next": "walk_home_together", "ifPassed": "job_hunt_together" },
      { "text": "席に戻って、最後の日まで働く", "next": "walk_home_last_day", "unlessPassed": "job_hunt_together" },
      { "text": "部長に「えらく長い電話でしたね」と言う", "next": "boss_long_call" }
    ]
  },

  "boss_long_call": {
    "title": "えらく長い",
    "text": "部長の手が、煙草の箱の上で止まった。\n\n「……なんの話だよ」\n\n「いえ。10分も、俺の話をしてくれたそうで」\n\n部長は何も言わずに出ていった。その日の煙草休憩は、いつもより長かった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "最後の日まで働く", "next": "walk_home_together", "ifPassed": "job_hunt_together" },
      { "text": "最後の日まで働く", "next": "walk_home_last_day", "unlessPassed": "job_hunt_together" },
      { "text": "同期に「お前も、一緒に辞めないか」と聞く", "next": "colleague_stays" }
    ]
  },

  "resign_phone_notebook": {
    "title": "今日の日付",
    "text": "「何書いてんだ」\n\n「今、言われたことです。日付も」\n\n部長は手帳をのぞき込んだ。ページは、もう半分以上埋まっている。\n\n「……冗談だろ、冗談」\n\n携帯は、胸のポケットに戻った。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「冗談も、書いておきます」", "next": "walk_home_together", "ifPassed": "job_hunt_together" },
      { "text": "「冗談も、書いておきます」", "next": "walk_home_last_day", "unlessPassed": "job_hunt_together" },
      { "text": "手帳を閉じて、同期に「お前も、一緒に辞めないか」と聞く", "next": "colleague_stays" }
    ]
  },

  "resign_call_first": {
    "title": "先に、かける",
    "text": "「前の会社から、電話があるかもしれません」\n\n電話の向こうの人は、少し黙った。\n\n「明細を見せてくれた方ですよね」\n\n「はい」\n\n「前の会社のことは、面接で聞きました。うちは、電話では決めません」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "礼を言って、最後の日まで働く", "next": "walk_home_together", "ifPassed": "job_hunt_together" },
      { "text": "礼を言って、最後の日まで働く", "next": "walk_home_last_day", "unlessPassed": "job_hunt_together" },
      { "text": "電話を切って、同期に「お前も、一緒に辞めないか」と聞く", "next": "colleague_stays" }
    ]
  },

  "colleague_recording": {
    "title": "前にも聞きました",
    "text": "「それ、前にも聞きましたよ」\n\n同期が、画面を押した。\n\n「俺が電話を一本かけたら、終わりだぞ」\n\n部長の声だった。部屋中に聞こえた。\n\n「……消せよ」\n\n「え、いい声じゃないですか」\n\n部長は、自分の携帯をしまって出ていった。同期の手は、机の下で震えていた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「ありがとう」と言って、最後の日まで働く", "next": "walk_home_last_day" },
      { "text": "「お前も、一緒に辞めないか」", "next": "colleague_stays" }
    ]
  },

  "colleague_stays": {
    "title": "あいつ",
    "text": "「二人とも抜けたら、あいつはどうすんだよ」\n\nあいつが誰のことかは、聞かなくても分かった。\n\n後輩は、部長に頼まれた雑用で、席にいない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「あいつのこと、頼む」", "next": "walk_home_together", "ifPassed": "job_hunt_together" },
      { "text": "「あいつのこと、頼む」", "next": "walk_home_last_day", "unlessPassed": "job_hunt_together" },
      { "text": "「あいつに教える時間だけ、もらうよ」", "next": "resign_one_more_month" }
    ]
  },

  "resign_one_more_month": {
    "title": "ひと月だけ",
    "text": "部長は、初めて退職届を手に取った。「日付だけ、直しといて」\n\n次の会社には、入社の日を延ばしてもらった。後輩には、毎日ひとつずつ教えた。ひと月で、後輩は俺に聞かなくなった。\n\n最後の日の朝、部長が机に来た。\n\n「後任、まだなんだわ。来月の締め、こいつ一人だぞ。かわいそうだと思わないの？」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「今日で、最後です」", "next": "walk_home_together", "ifPassed": "job_hunt_together" },
      { "text": "「今日で、最後です」", "next": "walk_home_last_day", "unlessPassed": "job_hunt_together" },
      { "text": "「来月の締めまでなら」", "next": "resignation_dragged" }
    ]
  },

  "job_search_burnout": {
    "text": "応募をやめた日も、また始めた日もあった。そのうち、今日がどちらの日なのかも、分からなくなった。\n\n最後に届いた不採用のメールを読んで、何も感じなかった。悲しくも、悔しくもない。便利になったものだと思った。\n\n転職サイトから、毎朝メールが届く。「あなたにぴったりの求人があります」\n\n配信を止めるボタンを押した。携帯が静かになった。\n\n「お前、25だろ。もうそんな若くないんだって」\n\n部長が笑う。「ははは……そうですね」と、俺も笑った。\n\n誰かに負けたわけではない。ただ、自分をかばう力が残っていなかった。\n\n次の給料日、明細を開けずに引き出しへ入れた。もう、おかしいとは思わなかった。\n\n【バッドエンド：もう、おかしいと思わない】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "another_black_company": {
    "text": "初日の朝、渡された名札には、別の人の名前がうっすら残っていた。\n\n「前の人、急に来なくなってね」と、新しい上司が笑った。\n\n定時は18時。18時に立つ人は、誰もいなかった。\n\n22時、窓に自分の姿が映っている。蛍光灯の色まで、前の会社と同じだった。\n\nあの夜、外からこの窓を見上げたのを思い出す。知っていて、来たのだ。もう一日もあの部屋にいられなかったから。\n\n隣の席の新人が、俺の顔を見て言った。\n\n「きついのって、最初だけですよね？」\n\n答えを、俺は知っていた。\n\n【バッドエンド：窓の明かりの、内側】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "promised_raise": {
    "text": "主任の手当は、月に5千円だった。代わりに、残業代の欄が明細から消えた。給料は、ほとんど変わらなかった。\n\n「主任なんだから当たり前だろ。会社、赤字なんだぞ」\n\n最初の仕事は、後輩に残業を頼むことだった。\n\n「悪いけど、今日も残れるか」\n\n「……勿論っすよ」\n\n守るために残ったはずの場所で、俺は毎晩それを言わせている。部長みたいな言い方をしかけて、口を押さえた。\n\nある朝、後輩の席は空いていた。人事部長が、書類を一枚持ってきた。\n\n「先月の、彼の勤務時間です。ここに、主任の印を」\n\n実際より、80時間少ない数字が並んでいた。\n\n【バッドエンド：守るために残った席で】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "walk_home_last_day": {
    "title": "最後の日の帰り道",
    "text": "最後の日。後輩と一緒に、歩いて帰った。\n\n「先輩がいなくなると、さびしいっす」\n\n「お前なら大丈夫だよ」\n\n本当は、置いていくようで苦しかった。でも、後輩の前では先輩らしくいないと。\n\n分かれ道まで来て、後輩が足を止めた。鞄の紐を、両手で握っている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「お互い頑張ろうな」と言って、後輩が行くのを見送る", "next": "parting_and_cry_then_jobhunt" },
      { "text": "「元気でな」と手を振って、先に歩き出す", "next": "junior_still_standing" },
      { "text": "「あの朝、眠れたか」と聞く", "next": "junior_next_day", "ifPassed": "junior_sent_home" },
      { "text": "「あの朝、置いていって悪かった」", "next": "platform_apology", "ifPassed": "junior_left_on_platform" }
    ],
    "arrival": {
      "at": 21,
      "lines": [
        {
          "ifPassed": "resign_one_more_month",
          "text": "引き継ぎのノートは、後輩の引き出しに入れてきた。"
        },
        {
          "ifPassed": "resign_call_first",
          "text": "部長は、電話の話を二度としなかった。"
        },
        {
          "ifPassed": "resign_phone_notebook",
          "text": "部長は、朝から一度も怒鳴らなかった。机の上に、手帳を出しておいたからだ。"
        },
        {
          "ifPassed": "colleague_recording",
          "text": "帰りぎわ、同期が自分の携帯を振ってみせた。「まだ、消してないからな」"
        },
        {
          "ifPassed": "boss_called_company",
          "text": "部長は、一日、こちらを見なかった。"
        }
      ]
    }
  },

  "platform_apology": {
    "title": "六本",
    "text": "後輩は、しばらく黙っていた。\n\n「六本です。見送ったの」\n\n「遅れるなよって、心配してくれたんだと思うことにしてました」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「次に乗れない朝は、電話しろ」", "next": "parting_and_cry_then_jobhunt" },
      { "text": "「そうか。なら、よかった」", "next": "junior_still_standing" }
    ]
  },

  "junior_next_day": {
    "title": "次の日",
    "text": "「はい。昼まで寝ました」\n\n後輩は、少し笑った。\n\n「でも、休んでも、次の日は来るんすよね」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「今度は、休むんじゃなくて、辞めていい」", "next": "parting_and_cry_then_jobhunt" },
      { "text": "「体だけは、気をつけろよ」", "next": "junior_still_standing" }
    ]
  },

  "walk_home_together": {
    "title": "「先に行っててください」",
    "text": "最後の日。後輩と一緒に、歩いて帰った。\n\n「この前の面接、だめでした」\n\n後輩は、前を見たまま言った。\n\n「でも、来週、もう一社受けます。長所の忍耐力は、消しました」\n\n分かれ道まで来て、足を止めた。\n\n「先輩、先に行っててください」\n\nそう言って、後輩は笑った。鞄の紐を、両手で握ったままだった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「お互い頑張ろうな」", "next": "parting_and_cry_then_jobhunt" },
      { "text": "「わかった。先に行ってる」と、歩き出す", "next": "junior_still_standing" }
    ],
    "arrival": {
      "at": 21,
      "lines": [
        {
          "ifPassed": "resign_one_more_month",
          "text": "引き継ぎのノートは、後輩の引き出しに入れてきた。"
        },
        {
          "ifPassed": "resign_call_first",
          "text": "部長は、電話の話を二度としなかった。"
        },
        {
          "ifPassed": "resign_phone_notebook",
          "text": "部長は、朝から一度も怒鳴らなかった。机の上に、手帳を出しておいたからだ。"
        },
        {
          "ifPassed": "boss_called_company",
          "text": "部長は、一日、こちらを見なかった。"
        }
      ]
    }
  },

  "junior_still_standing": {
    "title": "まだ、立っていた",
    "text": "少し歩いて、振り返った。\n\n後輩は、まだ同じ所に立っていた。目が合うと、慌てて笑った。\n\n「大丈夫っす。行ってください」\n\n大丈夫な顔には、見えなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "手を振って、そのまま帰る", "next": "left_junior_behind" },
      { "text": "引き返して、もう一度だけ隣に立つ", "next": "parting_and_cry_then_jobhunt" }
    ]
  },

  "resignation_dragged": {
    "text": "後任は、ひと月たっても決まらなかった。\n\n「募集はかけてる」と部長は言う。求人を探してみたが、うちの会社の名前はどこにもなかった。\n\n入社の日を、一度延ばしてもらった。二度目を頼んだとき、電話の向こうの人は、しばらく黙ってから言った。\n\n「お待ちしたかったのですが」\n\n責める声ではなかった。それがこたえた。\n\n引き出しの中で、退職届の角が丸くなっていく。日付のところだけ、三度書き直した跡がある。\n\nいい人だと思われたかった。それだけのことに、出口をひとつ使ってしまった。\n\n【バッドエンド：日付を書き直した退職届】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "left_junior_behind": {
    "text": "もう、振り返らずに帰った。会社を辞めたのは、正しい判断だったと今でも思う。\n\n新しい会社では、残業をすれば、その分の金が出る。よく眠れるようになった。\n\n同期から電話が来たのは、3か月後だった。\n\n「あいつ、倒れた」\n\n後輩のことだと、すぐに分かった。\n\n命に別状はない。もう会社には戻らないらしい。\n\n「あいつさ、お前が辞めた日、言ってたんだ。俺は大丈夫っすって」\n\n電話を切ったあと、台所で、鍋が吹きこぼれていた。\n\nあの分かれ道で、後輩は何か言いたそうだった。気づいていたのに、背を向けた。\n\n俺は逃げ切った。それは嘘ではない。\n\nその夜から、また眠れなくなった。\n\n目を閉じると、あの声がする。\n\n「先輩、俺は大丈夫っす」\n\n【バッドエンド：逃げ切った、ひとりで】",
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

  "consult_lawyer_first": {
    "title": "弁護士を探す",
    "text": "弁護士に頼む。言葉にすると、急に大ごとに思えた。\n\n検索すると、事務所の名前がいくつも並んだ。初回無料。即日解決。どこも頼もしく見えて、どこも同じに見える。\n\n費用の欄で指が止まる。残業代もろくに出ない会社で働く人間に、払える額なのだろうか。\n\n迷っている間にも、毎日は続く。早く誰かに預けて、楽になりたかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "初回無料で、今日会える事務所にお願いする", "next": "incompetent_lawyer" },
      { "text": "知り合いが薦めてくれた弁護士に、すぐ会う", "next": "lawyer_friend_call" },
      { "text": "時間をかけて、労働問題に詳しい弁護士を探す", "next": "research_lawyers" }
    ]
  },

  "lawyer_friend_call": {
    "title": "電話一本",
    "text": "「残業代ねえ。私は相続が専門なんですが、まあ、話せば分かりますよ」\n\n紹介された弁護士は、にこにこしていた。\n\n次の日の夕方、電話が来た。\n\n「会社に電話しておきました。部長さん、いい方じゃないですか。直すと言ってましたよ」\n\nその日、部長は束を持ってこなかった。何週間ぶりかで、20時に会社を出た。自分では、一言も言わずに済んだ。\n\n帰り際、煙草の箱を持った部長が、俺の背中を長いこと見ていた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "このまま、この弁護士に任せる", "next": "lawyer_initial_consultation_bad" },
      { "text": "断って、労働問題に詳しい弁護士を探し直す", "next": "research_lawyers" }
    ]
  },

  "research_lawyers": {
    "title": "昼休みの検索",
    "text": "昼休みのたびに、携帯で調べた。残業代の相談を多く受けているか。費用はいつ、いくらかかるのか。\n\n「弁護士？」\n\n同期が、横から画面をのぞいた。\n\n「お前、会社とやり合う気か」\n\n「まだ、調べてるだけ」\n\n「……調べてるだけの顔じゃないぞ」\n\n一つだけ、費用の説明がいちばん長い事務所があった。分かりにくいことを、分かるように書こうとしている文章だった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "その事務所に、相談を申し込む", "next": "lawyer_initial_consultation" },
      { "text": "費用を抑えられる事務所にお願いする", "next": "incompetent_lawyer" }
    ]
  },

  "lawyer_initial_consultation": {
    "title": "初めての相談",
    "text": "「残業の分のお給料、ずいぶん少ないですね。これは、いつからいつまでの分ですか」\n\n「……まるまる、ひと月分です」\n\nペンが止まった。\n\n「さかのぼって請求できるのは、今の法律では3年分です。入社は、いつですか」\n\n「3年目です」\n\n「では、まだ全部間に合います」\n\n間に合う。そんな言葉を、久しぶりに聞いた気がした。\n\n「いちばんつらかったのは、どんなことでしたか」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「大したことじゃないんですが」と前置きして話す", "next": "lawyer_downplay" },
      { "text": "時間がかかっても、最初から全部話す", "next": "evidence_collection_phase" }
    ],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "refuse_boss_task",
          "text": "手帳を出すと、弁護士は日付を指でたどって、「いい記録です。続けてください」と言った。それから、給与明細を長いこと見ていた。"
        },
        {
          "text": "弁護士は、給与明細を長いこと見ていた。"
        }
      ]
    }
  },

  "lawyer_downplay": {
    "title": "かばう言葉",
    "text": "「残業は、まあ、みんなやってるので。部長も、機嫌が悪い日があるだけで」\n\n話しながら、自分でもおかしいと思った。どうして俺は、部長をかばっているのだろう。\n\n弁護士は、最後まで待ってくれた。\n\n「今日は、ここまでにしますか。それとも、数字のことだけ進めましょうか」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「次までに、整理してきます」", "next": "lawyer_refuses_case" },
      { "text": "「やっぱり、もう30分いいですか」と、座り直して話す", "next": "evidence_collection_phase" },
      { "text": "「請求の計算だけ、お願いします」", "next": "lawyer_numbers_only" }
    ]
  },

  "lawyer_numbers_only": {
    "title": "15分の相談",
    "text": "部長の話は、一つもしないで済んだ。相談は15分で終わった。\n\n帰りの電車で、久しぶりに座って眠った。\n\n別れ際の言葉だけが、少し残っている。\n\n「会社は、なぜ残っていたのかを、必ず聞いてきます。話したくなったら、いつでも」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "今は考えないことにして、記録を集め始める", "next": "evidence_collection_phase" },
      { "text": "請求の計算だけなら、と費用の安い事務所に移る", "next": "incompetent_lawyer" }
    ]
  },

  "evidence_collection_phase": {
    "title": "働いた時間を集める",
    "text": "「働いた時間が分かるものを集めてください。退社した時刻のメモ、夜に送ったメール、タクシーの領収書。ご自分のもので構いません」\n\n弁護士は、そこで少し声を強くした。\n\n「会社の資料の扱いには、気をつけてください。そこを責められます。そろったら、早めに持ってきてください」\n\nその夜、23時10分。会社を出て、手帳に時刻を書いた。\n\nたった一行なのに、手が震えた。退社した時刻を自分で残したのは、これが初めてだった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "記憶が新しいうちに、今ある分を持っていく", "next": "lawyer_strategy_meeting_rushed" },
      { "text": "会社に通いながら、もうひと月書き足す", "next": "deleted_mail" },
      { "text": "自分の名前の欄だけ、会社の勤怠表を写しておく", "next": "evidence_discovered" }
    ],
    "arrival": {
      "at": 136,
      "lines": [
        {
          "ifPassed": "lawyer_friend_call",
          "text": "携帯のメールを遡った。あの電話の日から、部長は夜の指示をメールで送らなくなった。口で言って、帰っていく。"
        },
        {
          "text": "携帯のメールを遡った。部長の指示が、夜の時刻で並んでいた。"
        }
      ]
    },
    "traces": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "lawyer_initial_consultation",
          "unlessPassed": "lawyer_numbers_only",
          "text": "最初から全部話した。弁護士は、一度も遮らなかった。"
        }
      ]
    }
  },

  "lawyer_strategy_meeting_rushed": {
    "title": "足りない日付",
    "text": "机に並べると、思ったより少なかった。領収書が9枚。夜のメールが、ふた月分。\n\n「請求はできます」と弁護士は言った。「ただ、会社に『その日は帰っていた』と言われたとき、言い返せる日が限られます」\n\nカレンダーの白い日が、いくつもある。\n\nその日も、会社にいた。いたはずなのに、いたと言えるものがない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "ひと月かけて、メモと領収書を集め直す", "next": "lawyer_strategy_meeting" },
      { "text": "今ある分だけで、先に請求する", "next": "lawyer_white_days" }
    ]
  },

  "lawyer_white_days": {
    "text": "ふた月後、会社の弁護士と向かい合った。\n\n「この日は、定時で帰っていますね」\n\n会社の弁護士は、カレンダーの白い日を一つずつ指で数えた。\n\nいた。その日も、いた。なのに、言えるものがない。\n\n認められた分は、思っていた額の、ずっと手前だった。\n\n次の朝も、8時に席に着いた。\n\n「会社に請求して、それだけ？」\n\n部長は笑って、束を置いた。\n\n【バッドエンド：白い日】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "lawyer_strategy_meeting": {
    "title": "請求する金額",
    "text": "弁護士が、計算した紙を差し出した。\n\n一番下の数字を見て、桁を数え直した。俺の年収より多い。\n\n「これが、払われていなかった分です」\n\n毎月あの額で、納得したことにしてきた。これだけのものを、俺は黙って渡していたのか。\n\n「決着まで、半年はかかると思ってください。その間も、会社に通うことになります。一人で耐えようとしないでくださいね」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "請求する前に、同期と後輩に打ち明ける", "next": "lawyer_group_negotiation" },
      { "text": "「部長を辞めさせたいんです。できないなら、意味がありません」", "next": "client_lawyer_conflict" },
      { "text": "自分一人の名前で、会社に請求する", "next": "lawyer_individual_negotiation" }
    ]
  },

  "lawyer_group_negotiation": {
    "title": "二人に打ち明ける",
    "text": "帰り道、二人に話した。\n\n同期は、しばらく黙って歩いた。\n\n「俺は、名前は出せない。悪い」\n\nそれから、鞄を持ち直した。\n\n「でも、部長が夜中に送ってきたメールは全部残してある。それは使ってくれ」\n\n後輩は、立ち止まった。\n\n「俺、書きます。先輩が毎晩残ってたこと、見てましたから」\n\n「会社に、名前が知られるぞ」\n\n「……勿論っすよ」\n\nいつもより、少しだけ返事が遅かった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "後輩に、見たことを書いてもらう", "next": "lawyer_demanding_negotiation" },
      { "text": "気持ちだけ受け取って、一人で請求する", "next": "lawyer_individual_negotiation" }
    ]
  },

  "lawyer_demanding_negotiation": {
    "title": "後輩の名前",
    "text": "後輩が書いた紙を添えて、会社に請求書を送った。\n\n届いた次の日から、後輩の席に仕事が来なくなった。代わりに、倉庫の片付けを命じられた。一人で、終わる日も決められずに。\n\n「いやあ、助かるよ。お前、字を書くの得意なんだって？」\n\n部長が笑う。後輩も「は、はい」と笑おうとした。\n\n夕方、倉庫から戻った後輩の手は、埃で真っ黒だった。\n\n「先輩、大丈夫っす。俺が書くって言ったんで」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "後輩には耐えてもらう。弁護士を通して、扱いをやめるよう求める", "next": "company_initial_response" },
      { "text": "これ以上は巻き込めない。請求を取り下げる", "next": "intimidation_success" }
    ]
  },

  "lawyer_individual_negotiation": {
    "title": "請求書が届いた日",
    "text": "弁護士の名前が入った封筒が、会社に届いた。\n\n部長が、それを持って俺の席まで来た。部屋中が、聞いていないふりをしている。\n\n「お前、会社を訴えるのか。3年も面倒見てやったのに」\n\n面倒を見てもらった覚えはない。喉まで出かかった。\n\nそこへ、人事部長が割って入った。\n\n「まあまあ。会議室で話しましょう。弁護士さん抜きで、お互い、ざっくばらんに」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "話だけなら、と会議室へ行く", "next": "lawyer_listen_first" },
      { "text": "「弁護士を通してください」と答える", "next": "company_initial_response" },
      { "text": "「ふざけるな」と、部長に言い返す", "next": "lawyer_talked_back" }
    ]
  },

  "lawyer_talked_back": {
    "title": "言い返した日",
    "text": "「ふざけるな」\n\n声は、大きくなかった。それでも、部屋中に聞こえた。\n\n部長が、一歩下がった。\n\nその週は、机に束が来なかった。いつも定時で帰る人が、すれ違いざまに小さくうなずいた。胸が、少し軽い。\n\nただ、人事部長は、あの日から手帳を手放さない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士に、言い返したことを自分から話す", "next": "company_initial_response" },
      { "text": "謝るまで引かないと決めて、部長の席へ行く", "next": "lawyer_negotiation_breakdown" }
    ]
  },

  "lawyer_listen_first": {
    "title": "弁護士抜きの会議室",
    "text": "「30万円、今日お支払いできます」\n\n人事部長は、もう書類を用意していた。\n\n「弁護士さんに頼むと、費用がかかるでしょう。会社も、君も、早く終わったほうがいい」\n\n30万円。家賃の、何か月分だろう。\n\n「請求書の額は、正直、無理ですよ。うちは赤字ですから。あれを払ったら、皆さんのボーナスどころではなくなる」\n\n皆さん、という言葉が、重く残った。\n\nペンが、こちらに向けて置かれている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "30万円で、名前を書く", "next": "quick_low_settlement" },
      { "text": "書類を持ち帰って、弁護士に見せる", "next": "company_initial_response" }
    ]
  },

  "company_initial_response": {
    "title": "会社の言い分",
    "text": "会社の弁護士から、書面が届いた。\n\n「残業は、本人が自分の判断で行ったものである。部長が残るよう命じた事実はない。ただし、早期の解決のため、30万円を支払う用意がある」\n\n弁護士は、会社の書面を指でたたいた。「これは、怒っていいところですよ」\n\n机の上には、印刷した部長のメールがある。届いた時刻は、22時。\n\n「今日中な。朝イチで見る」\n\n「話し合いで認めないなら、裁判所で話しましょう。労働審判という手続きがあります」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "労働審判を申し立てる", "next": "negotiation_pressure_tactics" },
      { "text": "会社に通いながら争うのは避けて、30万円で区切る", "next": "quick_low_settlement" }
    ],
    "arrival": {
      "at": 86,
      "lines": [
        {
          "ifPassed": "lawyer_talked_back",
          "text": "最後に、一行足されていた。「なお、請求者本人の言動にも、問題があった」\n\n言い返したのは、一言だけだ。それなのに。\n\n読み終えて、笑いそうになった。命じた事実はない。"
        },
        {
          "ifPassed": "lawyer_demanding_negotiation",
          "text": "読み終えて、笑いそうになった。命じた事実はない。\n\n後輩のことは、一行だけあった。「倉庫の整理は、通常の業務の範囲内です」\n\nその日も、後輩は埃だらけで倉庫から戻ってきた。\n\n「先輩、俺はまだ平気っす」\n\n弁護士が二度目の手紙を出すと、次の週、後輩の席に仕事が戻った。"
        },
        {
          "text": "読み終えて、笑いそうになった。命じた事実はない。"
        }
      ]
    }
  },

  "negotiation_pressure_tactics": {
    "title": "仕事のない席",
    "text": "申し立てた次の週、俺の席は、部屋の一番奥に移された。\n\n「お前の仕事はないから。座ってるだけでいいぞ。楽でいいなあ」\n\n8時から20時まで、何も置かれていない机の前に座る。誰も話しかけてこない。いつも定時で帰る人たちも、目をそらして出ていく。\n\n忙しいほうが、まだ楽だった。\n\n廊下で、人事部長が言った。\n\n「居づらいでしょう。取り下げれば、すぐ元に戻しますよ」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "されたことを手帳に書きながら、席に座り続ける", "next": "empty_desk" },
      { "text": "会社を辞めて、外から争う", "next": "leave_while_fighting" },
      { "text": "いったん取り下げて、体を休めてから出し直す", "next": "intimidation_success" }
    ]
  },

  "leave_while_fighting": {
    "title": "会社を離れて争う",
    "text": "「辞めても、請求は続けられます」\n\n弁護士にそう聞いて、退職届を出した。引き止める人はいなかった。\n\n朝、目が覚める。行く場所がない。体は楽になったのに、貯金の残りを見るたびに、胸が苦しくなる。\n\n後輩からメッセージが届いた。\n\n「先輩の席、まだ空いてます」\n\n責めているわけではない。分かっている。それでも、自分だけ先に出てきた気がした。\n\n審判の日まで、あとひと月。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "節約しながら、審判の日を待つ", "next": "labor_tribunal" },
      { "text": "生活を立て直すのを先にして、30万円で区切る", "next": "quick_low_settlement" }
    ]
  },

  "labor_tribunal": {
    "title": "労働審判の日",
    "text": "裁判所の部屋は、思っていたより狭かった。\n\n審判官が一人、審判員が二人。向かいに、人事部長と部長が座っている。\n\n「残れなんて、一度も言ってませんよ」と部長は言った。「こいつが、好きで残ってたんです」\n\n審判官が、俺を見た。\n\n「では、なぜ残っていたのですか」\n\n簡単な質問だった。なのに、すぐには声が出なかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "手帳を開いて、時刻と金額を読み上げる", "next": "lawyer_low_settlement" },
      { "text": "「断れませんでした」と、覚えていることを話す", "next": "settlement_amount_negotiation", "unlessPassed": "lawyer_numbers_only" },
      { "text": "「それは違います」と、部長のほうに向き直る", "next": "lawyer_negotiation_breakdown" }
    ],
    "arrival": {
      "at": 102,
      "lines": [
        {
          "ifPassed": "lawyer_numbers_only",
          "text": "隣の弁護士が、こちらを見た。この人には、部長の話を一度もしていない。"
        },
        {
          "ifPassed": "lawyer_talked_back",
          "text": "会社側の机には、「本人の言動にも問題があった」と書かれた紙が置かれている。"
        },
        {
          "text": "手帳のページをめくる音がした。"
        }
      ]
    }
  },

  "lawyer_low_settlement": {
    "title": "言えなかったこと",
    "text": "「はい」「23時10分です」「その日も残りました」\n\n間違えずに答えた。けれど、審判員の一人が首をかしげた。\n\n「自分の判断で残った日も、あったのではありませんか」\n\n部長が、深くうなずく。会社は、30万円から動こうとしない。\n\n休憩の廊下で、弁護士が言った。\n\n「正確でした。でも、あなたがどうして帰れなかったのかは、まだ誰も聞いていません」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "部屋に戻り、もう一度話をさせてほしいと頼む", "next": "settlement_amount_negotiation" },
      { "text": "これ以上は話せない。30万円を受け入れる", "next": "quick_low_settlement" }
    ]
  },

  "settlement_amount_negotiation": {
    "title": "認めないという一文",
    "text": "帰ろうとするたびに、机に束が置かれたこと。22時に「今日中な」とメールが来たこと。断れば次の日はもっと増える気がして、受け取るしかなかったこと。\n\n話し終えると、部屋は静かだった。部長だけが、下を向いて携帯を触っている。\n\nしばらくして、審判官が解決の案を示した。請求した額の、8割。\n\n会社は、払うと言った。ただし、一文を入れたいという。\n\n「会社は、責任を認めるものではない」\n\n8割なら、十分すぎる額だ。それなのに、その一文から目が離せなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "お金で区切りをつける。その案で進める", "next": "company_counteroffer" },
      { "text": "「一言だけ、謝ってもらえませんか」と言う", "next": "ask_for_apology" },
      { "text": "案を断る。全額と、責任を認めさせたい", "next": "lawyer_demand_full_amount" }
    ]
  },

  "ask_for_apology": {
    "title": "頭を下げた人",
    "text": "「はっ？ なんで俺が」\n\n部長は、本当に分からないという顔をした。\n\nこの人は、一生分からないのだ。怒りよりも先に、力が抜けた。\n\n次の話し合いの日、部長の席には専務が座っていた。\n\n「申し訳なかった」\n\n専務は立ち上がって、頭を下げた。長い時間だった。\n\n「知っていました。知っていて、何も言わなかった」\n\n許せるかどうかは、分からない。ただ、あの夜は、なかったことにはならなくなった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "謝罪を受け取り、解決の案で進める", "next": "company_counteroffer" },
      { "text": "謝られても足りない。裁判で白黒をつける", "next": "lawyer_demand_full_amount" }
    ]
  },

  "lawyer_demand_full_amount": {
    "title": "裁判になる",
    "text": "話し合いはまとまらず、裁判になった。\n\n季節が、二つ過ぎた。書面を出して、ひと月待つ。返事が来て、また書く。\n\n会社の話は、そのたびに小さく変わる。ボーナスはなくなり、定時で帰っていた人たちも、何人か辞めたらしい。\n\n「裁判所が、もう一度、和解を勧めています」と弁護士が言った。「額は、前とほとんど同じです」\n\nここまで来て、同じ額。\n\n「判決まで進めば、全額が認められる見込みはあります。ただ、あと1年はかかります」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "和解に応じる", "next": "company_counteroffer" },
      { "text": "判決が出るまで続ける", "next": "judgment_too_late" }
    ]
  },

  "company_counteroffer": {
    "title": "会社からの電話",
    "text": "中身は裁判所の外で書面にしたい、と会社は言った。\n\n数日後、合意の書類が、弁護士ではなく俺の家に届いた。12ページあった。これに署名すれば、あの会社との関係は全部終わる。\n\n読み始めてすぐ、携帯が鳴った。人事部長だった。弁護士を通さず、直接かけてきた。\n\n「今日中にお返事をいただければ、来週には振り込めます。中身は、話し合ったとおりですから」\n\n来週。来週には、全部終わる。\n\n会社の名前が出るたびに、胃が痛くなる生活が終わる。最後まで読まなくても、もういいのではないか。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "話し合った額かを確かめて、署名する", "next": "unfair_contract_terms" },
      { "text": "返事は明日にすると伝えて、弁護士に回す", "next": "settlement_agreement_review" },
      { "text": "振り込みを早めてくれるなら、今日署名すると返す", "next": "rushed_signature" }
    ]
  },

  "settlement_agreement_review": {
    "title": "11ページ目の一文",
    "text": "弁護士の指が、11ページ目で止まった。\n\n「退職後2年間、同じ業界の会社に勤めないこと」\n\n話し合いでは、一度も出なかった言葉だった。\n\n「この業界で、続けたいですか」\n\n3年近く、部長の下で覚えた仕事だ。嫌な思い出しかないはずだった。\n\nでも、できるようになったことまで、あの会社に置いていくのか。\n\n「外すよう求めれば、会社は額を下げてくるかもしれません。決めるのは、あなたです」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "額が下がっても、一文を外してもらう", "next": "receive_settlement_money" },
      { "text": "額を下げられないように、このまま署名する", "next": "unfair_contract_terms" }
    ]
  },

  "receive_settlement_money": {
    "text": "振り込まれた日、銀行の機械の前で、しばらく動けなかった。\n\n少し額は下がった。それでも、今までの明細とは、比べものにならなかった。\n\nあの夜も、あの夜も、俺は働いていた。それがようやく、本当のことになった。\n\nひと月後、海の見える町で、後輩と会った。俺は次の会社が決まっていた。同じ業界の、17時に電気が消える会社だ。\n\n後輩は、しばらく海を見ていた。それから、鞄から手帳を出した。\n\n23時10分。22時50分。土曜日、出勤。\n\n「俺も、書き始めたんです」\n\n俺は、弁護士の名刺を取り出した。\n\n「一人で行くなよ。最初は、ついていくから」\n\n【グッドエンド：弁護士による和解成功】",
    "background": "/images/bg/beach.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [],
    "arrival": {
      "at": 105,
      "lines": [
        {
          "text": "弁護士に礼を言うと、「記録を残したのは、あなたですよ」と返ってきた。"
        }
      ]
    }
  },

  "incompetent_lawyer": {
    "text": "「まあ、やってみますよ」\n\n安い事務所の弁護士は、明細を見ずにそう言った。\n\nそれから、電話をしてもつながらなくなった。ふた月後、一通のメールが届いた。\n\n「先方と話しました。10万円でまとまりましたので、費用を引いてお振り込みします」\n\n通帳に載ったのは、2万円と少しだった。\n\n安いから選んだのではない。それしか払えなかったのだ。\n\n翌日、部長が明細を配りながら言った。\n\n「お前、弁護士に頼んだんだって？ いい勉強になったな」\n\n給料は、今月も何も変わっていなかった。\n\n【バッドエンド：払えたのは、それだけだった】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "lawyer_initial_consultation_bad": {
    "text": "任せることにした。まだ、何も集めていなかった。\n\n3日後、部長が俺の机に来た。振り返ると、煙草の箱を持って立っていた。\n\n「聞いたぞ。俺に、何か誤解があるんだって？」\n\nいつもの倍の束が、机に置かれた。\n\n弁護士に電話すると、「直接話すのが一番ですよ」と言われた。\n\n【バッドエンド：話せば分かる、と言われて】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "lawyer_refuses_case": {
    "text": "「分かりました。もし、話したくなったら、また来てください」\n\n帰り道、23時まで残った日のことを思い出した。部長の束が、机に積まれていく音も。\n\n全部、言えたはずだった。もう一度予約する勇気は、とうとう出なかった。\n\n【バッドエンド：大したことじゃないんですが】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "client_lawyer_conflict": {
    "text": "「会社の人事を、こちらから求めることはできません。請求できるのは、払われていない賃金と……」\n\n「じゃあ、あの人は何も失わないんですか」\n\n声が大きくなった。弁護士は何も悪くない。分かっているのに、止まらなかった。\n\n「部長が辞めないなら、意味がないんです。それができないなら、何のための弁護士なんですか」\n\n長い沈黙があった。\n\n「申し訳ありません。私では、お力になれません」\n\n預けていた記録が、封筒に入って戻ってきた。\n\n怒る相手を、間違えた。部長には一度も言えなかったことを、味方になってくれた人に、全部ぶつけた。\n\n【バッドエンド：怒る相手を間違えた】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "lawyer_negotiation_breakdown": {
    "text": "気づいたら、部長の目の前に立っていた。\n\n言いたかったことが、全部出た。煙草休憩のこと。後輩のこと。給料のこと。自分でも驚くほど、大きな声だった。\n\n部長は、一歩下がって、怯えた顔をしてみせた。\n\n「ほら、こういう奴なんですよ。みんな、怖がってるんです」\n\n人事部長が、静かにメモを取っている。\n\nその日から、会社の書面には同じ言葉が並ぶようになった。「本人の言動にも、問題があった」\n\n話し合いは長引いて、最後に残ったのは、わずかなお金と、怒鳴る男という評判だった。\n\n入社してからずっと、怒鳴り続けていたのは、あっちだったのに。\n\n【バッドエンド：怒鳴ったのは、一度だけ】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "intimidation_success": {
    "text": "「分かりました」と弁護士は言った。「あなたが決めることです。……大丈夫ですか」\n\n大丈夫です、と答えた。\n\n次の日、俺の机には、また書類の束が積まれていた。\n\n「大人になったなあ」と、部長が肩を叩く。\n\n積まれた束を見て、少しほっとした。そのことが、何より怖かった。\n\n後輩は、もう俺に何も聞かなかった。聞いても仕方がないと、思わせてしまったのかもしれない。\n\n引き出しの奥に、時刻を書いた手帳がある。捨てられないまま、請求できる夜が、一日ずつ期限を過ぎていく。\n\n【バッドエンド：期限を過ぎていく夜】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "quick_low_settlement": {
    "text": "30万円で、名前を書いた。\n\n終わった。そう思ったら、足の力が抜けた。やっと眠れると思った。\n\n夜、布団の中で、つい計算してしまった。会社に残った夜の数で、30万円を割る。\n\n一晩、500円に届かなかった。\n\n書類には、「今後、会社に何も請求しない」と書いてあった。もう、足りないとは言えない。\n\n会社では今日も、部長が後輩に束を渡しているはずだ。「今日中な」と言って、煙草を吸いに出ていくのだ。\n\n30万円は、会社にとって、ずいぶん安い買い物だったのだと思う。\n\n【バッドエンド：一晩、500円】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "deleted_mail": {
    "text": "ひと月かけて、手帳の白い日を埋めた。\n\n事務所へ持っていく朝、会社のメールを開くと、受信箱が空だった。携帯を開いても、同じだった。見ていたのは、会社の受信箱そのものだった。\n\n「システムを入れ替えたんだよ。古いのは消えちゃったなあ」\n\n部長は、笑っていた。\n\n手帳には、俺の字しかない。命じられた証拠は、どこにもなくなった。\n\n【バッドエンド：消えたメール】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "empty_desk": {
    "text": "書くことは、毎日あった。8時、机には何もない。10時、誰も話しかけてこない。\n\n三週目の朝、手帳を開いても、字が書けなかった。\n\n「よく座ってられるなあ。感心するよ」\n\n部長の声が、遠くから聞こえた。\n\n病院の帰り、弁護士に電話をした。「続けられません」と言うのが、やっとだった。\n\n【バッドエンド：何もない机】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "rushed_signature": {
    "text": "「それなら、今日中に」と人事部長は言った。\n\n送り返した署名の上には、「今後、一切の請求をしない」という一行があった。\n\n書類の金額は、書き換えられていた。振り込まれたのは、話し合った額の半分にも届かなかった。\n\n「どうして、相談してくれなかったんですか」\n\n弁護士の声は、静かだった。\n\n早く終わらせたかった。それだけだった。\n\n残りは、もう誰にも請求できない。\n\n【バッドエンド：急いだ署名】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "unfair_contract_terms": {
    "text": "お金は、約束どおり振り込まれた。会社とは、もう関係がない。\n\nそう思っていた。\n\n春、いい会社に出会えた。面接で、これまでの仕事の話をした。初めて、これまでの自分を褒めてもらえた。\n\n内定の連絡の次に来たのは、取り消しの連絡だった。\n\n「前の会社から、うちに通知が届きまして」\n\n退職後2年間、同じ業界の会社に勤めないこと。\n\n「この業界は狭いからなあ」\n\n部長の声が、聞こえた気がした。\n\n【バッドエンド：11ページ目の一文】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 164,
      "lines": [
        {
          "ifPassed": "settlement_agreement_review",
          "text": "十一ページ目の一行。分かっていて、俺が署名した。こんなに早く効くとは、思っていなかった。"
        },
        {
          "text": "書類の11ページ目に、たしかに俺の署名の上に、そう書いてある。"
        }
      ]
    }
  },

  "judgment_too_late": {
    "text": "判決の日、弁護士が小さくうなずいた。\n\n全額が、認められた。会社の責任も、はっきりと書かれていた。\n\n全部、本当のことだった。裁判所が、そう言ってくれた。\n\n会社が潰れたと聞いたのは、その3日後だった。\n\n片田舎の建物の前に、紙が一枚貼ってある。同期と後輩が、その前に立っていた。二人とも、先月の給料が出ていないという。\n\n部長は、とっくに別の会社に移っていた。\n\n「先輩、勝ったんすよね」\n\n後輩が言った。嫌味ではなかった。\n\n判決の紙を持ったまま、何も答えられなかった。\n\n【バッドエンド：勝訴、払う相手なし】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "labor_inspection": {
    "title": "労基署の窓口",
    "text": "向かいに座った職員は、給与明細の「残業代 110円」を見て、もう一度見た。\n\n「残業は、月にどのくらいですか」\n\n「平日は20時か23時までで、土曜も出ています。80時間は超えていると思います」\n\n「残業には、2割5分以上の割増賃金が必要です。これは、話を聞かせてもらう必要がありますね」\n\n責められているわけではないのに、泣きそうになった。\n\n「働いた時間が分かるものは、ありますか」\n\n答えられなかった。何時に帰ったかなんて、どこにも残していない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "一人では心細い。同期と後輩に、組合の話をする", "next": "union_member_recruitment" },
      { "text": "自分の分を取り返すため、弁護士を探す", "next": "consult_lawyer_first" },
      { "text": "名前を伏せて申告できないか、聞いてみる", "next": "plan_anonymous_report" }
    ],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "accept_overtime_daily",
          "text": "労働基準監督署の窓口は、思っていたより静かだった。カウンターに、給与明細と「要精密検査」の紙を並べた。"
        },
        {
          "ifPassed": "tell_junior_the_truth",
          "text": "二人で来るつもりだった。朝、後輩から「部長に呼ばれて、抜けられません」と届いた。\n\n労働基準監督署の窓口は、思っていたより静かだった。"
        },
        {
          "text": "労働基準監督署の窓口は、思っていたより静かだった。"
        }
      ]
    }
  },

  "plan_anonymous_report": {
    "title": "名前を伏せて申告する",
    "text": "「会社に、誰が言ったか知られますか」\n\n「お名前を伏せて調べることはできます。申告したことを理由に、会社が不利益な扱いをすることも、法律で禁じられています」\n\n職員は、少し間を置いた。\n\n「ただ、会社の側で、誰だろうと探すことはあるかもしれません」\n\n部長の顔が浮かんだ。間違いなく、探すだろう。\n\n申告の用紙が、目の前に置かれている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "手元の明細だけで、今日申告する", "next": "submit_evidence_report" },
      { "text": "いったん持ち帰り、同期と記録を集める", "next": "gather_evidence_with_colleague" }
    ]
  },

  "gather_evidence_with_colleague": {
    "title": "同期と記録を集める",
    "text": "「労基に行ったのか。お前が？」\n\n同期は、しばらく俺の顔を見ていた。それから、手帳を出した。\n\n「じゃあ、俺も書く。帰った時間だけでいいんだよな」\n\nその日から、会社を出るたびに二人で時刻を書いた。23時5分。22時40分。土曜日、19時。\n\nふた月で、手帳が埋まっていく。並べて見ると、自分たちの生活がどこにもなかった。\n\n「会社のパソコンにも、記録が残ってるはずだよな」と同期が言った。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "二人の手帳を持って、申告に行く", "next": "submit_evidence_report" },
      { "text": "会社のパソコンの記録も、写しておく", "next": "evidence_discovered" }
    ]
  },

  "submit_evidence_report": {
    "title": "会社に調査が入る",
    "text": "ひと月後、会社に労基署の人が来た。\n\n会議室のドアが閉まり、部長の声が低くなった。あの人が敬語で話すのを、初めて聞いた。\n\n調査が帰った後、部長は部屋の真ん中に立った。\n\n「誰だよ。言ったやつ」\n\n誰も答えない。部長は一人ずつ顔を見て、後輩の前で止まった。\n\n「お前か？ 最近、元気なかったもんなあ」\n\n「お、俺じゃないです」\n\n後輩の声が、震えていた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「俺です」と手を挙げる", "next": "admit_report" },
      { "text": "黙ったまま、調査の結果を待つ", "next": "wait_investigation_results" }
    ]
  },

  "admit_report": {
    "title": "「俺です」",
    "text": "「……へえ。お前が」\n\n部長は、それ以上何も言わなかった。怒鳴られるより、ずっと怖かった。\n\n帰り道、同期と後輩が追いかけてきた。\n\n「お前なあ。一人で背負うなよ」\n\n「先輩。俺、言えませんでした。すみません」\n\n謝らなくていい、と言った。俺だって、手を挙げるまで足が震えていた。\n\n明日から、何をされるか分からない。\n\nけれど、もう隠すものがない。そう思ったら、少しだけ息がしやすかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "何かされる前に、弁護士を探す", "next": "consult_lawyer_first" },
      { "text": "「三人で、組合を作らないか」と言う", "next": "union_after_report" },
      { "text": "ここまでにして、次の会社を探す", "next": "job_hunt_start" }
    ]
  },

  "wait_investigation_results": {
    "title": "是正勧告",
    "text": "会社に、是正勧告が出た。法律に違反している所を直しなさい、という文書だ。\n\n次の給料日、明細を開いた。残業代の桁が、増えている。\n\n「これで文句ないだろ」と、部長は明細を配って回った。\n\n払われたのは、先月の分からだけだった。その前の夜のことは、何も書かれていない。\n\n労基署に電話で聞くと、職員は申し訳なさそうに言った。\n\n「これまでの分を取り返すには、ご自身で会社に請求していただくことになります」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "これまでの分も取り返すため、弁護士を探す", "next": "consult_lawyer_first" },
      { "text": "元に戻されないよう、組合を作る話をする", "next": "union_member_recruitment" },
      { "text": "少しは良くなった。しばらく様子を見る", "next": "continue_improved_company" }
    ]
  },

  "continue_improved_company": {
    "title": "20時の打刻",
    "text": "三か月は、本当に良かった。20時には、部屋の電気が消えた。\n\n四か月目に、部長が言った。\n\n「これからは、20時になったら全員、退社の打刻をしろ。労基がうるさいからな」\n\nみんなが打刻をした。そして、席に戻った。\n\n「ほら、今日中の分、残ってるぞ」\n\n記録の上では、もう誰も会社にいない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "前よりはましだと、打刻をして席に戻る", "next": "moderate_improvement_ending" },
      { "text": "もう無理だ。その場で辞めると言う", "next": "transfer_regret" },
      { "text": "残りながら、転職活動を始める", "next": "job_hunt_start" }
    ]
  },

  "moderate_improvement_ending": {
    "text": "20時に打刻をして、22時まで働く。\n\n明細には、正しい残業代が載っている。20時までの分だけが。\n\n半年後、労基署の人がもう一度来た。記録を見て、うなずいた。\n\n「きちんと、改善されていますね」\n\n人事部長が、にこやかに頭を下げる。\n\n違うんです。そう言えばよかった。席を立てば、五歩で届く距離だった。\n\nけれど、打刻をしたのは俺だ。毎晩、自分の手で。\n\n「お疲れ様でした」と、その人は帰っていった。外は、まだ明るかった。\n\n【バッドエンド：記録の上では、もう誰もいない】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "transfer_regret": {
    "text": "「辞めます」\n\n言えた。鞄を持って、外に出た。夜の風が気持ちよかった。\n\nよく眠れたのは、最初の一週間だけだった。\n\n次を決めていなかった。貯金は、ふた月分もない。あの給料では、貯まるわけがなかった。\n\n家賃の日が近づくたびに、応募する会社の条件を、一つずつ消していった。土日休み。残業なし。残業代、全額支給。\n\n最後に残った求人に、電話をかけた。\n\n「うちは8時から20時までだけど、大丈夫？」\n\n「……大丈夫です」\n\n聞き覚えのある時間だった。\n\n【バッドエンド：一つずつ、条件を消していく】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "evidence_discovered": {
    "text": "「それは、何の写しですか」\n\n振り返ると、人事部長が立っていた。いつからそこにいたのか、分からない。\n\n「自分の、働いた時間です」\n\n「会社の情報ですよね。持ち出そうとしていた、ということになりますが」\n\n丁寧な声だった。怒鳴られるほうが、まだよかった。\n\n会議室で、退職届の用紙を渡された。「大ごとにしたくないのは、お互い様でしょう」\n\n書いている間、廊下から部長の笑い声が聞こえた。\n\n自分が何時まで働いたか。それを知ろうとしただけだった。\n\n【バッドエンド：証拠集めがバレて退職勧告】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_route": {
    "title": "組合、ないのかなあ",
    "text": "「労働組合とか、ないのかなあ」\n\n「うちにはないだろ、そんなの」同期は声を落とした。\n\n「ないなら、作れないのかな」\n\n言ってから、自分で驚いた。愚痴のつもりだったのに、少しだけ本気の声が出た。\n\n同期は部長の席をちらりと見る。煙草休憩から、まだ戻っていない。\n\n「作った次の日に、俺たちの席が残ってると思うか」\n\n思わない。だから今まで、誰も言わなかったのだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "それでも、作り方を調べてみる", "next": "research_union" },
      { "text": "会社を変えるより、自分が移る道を選ぶ", "next": "job_hunt_start" },
      { "text": "まず、外の窓口である労基署に聞きに行く", "next": "labor_inspection" }
    ]
  },

  "research_union": {
    "title": "作り方を調べる",
    "text": "組合は、二人いれば作れる。役所への届け出もいらない。\n\n会社は、組合との話し合いを、正当な理由なく断れない。組合に入ったことを理由に、辞めさせることもできない。\n\n次の日の昼休み、同期と画面を並んで読んだ。\n\n「書いてあることと、うちの会社がやることは、別だけどな」\n\n同期の言うとおりだった。守ってくれる決まりがあっても、最初の一歩を踏み出すのは、俺たちだ。\n\n部長の足音がして、画面を閉じた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "信頼できる人に、声をかける", "next": "union_member_recruitment" },
      { "text": "巻き込む怖さが勝ち、一人で会社を出る準備をする", "next": "job_hunt_start" },
      { "text": "労基署で、会社のしていることを確かめる", "next": "labor_inspection" }
    ]
  },

  "union_member_recruitment": {
    "title": "給湯室で声をかける",
    "text": "給湯室に、同期と後輩を呼んだ。\n\n「組合、本気で作らないか」\n\n「勿論っすよ。俺に出来ることなら」\n\n後輩は、いつもと同じ返事をした。意味を分かっているのか、不安になるくらい早かった。\n\n同期は、しばらく黙っていた。\n\n「部長の耳に入ったら、終わりだぞ」\n\n「分かってる」\n\n「……まあ、もう終わってるようなもんか。この会社」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "二人は巻き込まず、まず一人で人事部に聞いてみる", "next": "union_ask_alone" },
      { "text": "この三人で、日曜に集まる", "next": "union_preparation_meeting" },
      { "text": "信用できそうな人にも、声をかけておく", "next": "union_nice_replies" }
    ]
  },

  "union_after_report": {
    "title": "隠すものもない",
    "text": "「三人で、組合を作らないか」\n\n「部長に名乗った、その日にか」と同期が言った。\n\n「もう、隠すものもないしな」\n\n同期が、吹き出した。\n\n「……まあ、そうだな」\n\n「勿論っすよ」と後輩が言った。「今度は、俺も言います」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "この三人で、日曜に集まる", "next": "union_preparation_meeting" },
      { "text": "信用できそうな人にも、声をかけておく", "next": "union_nice_replies" }
    ]
  },

  "union_ask_alone": {
    "title": "一人で人事部へ",
    "text": "二人の名前が出る前に、俺だけで確かめておきたかった。\n\n「残業代が、これだけなのはなぜですか」\n\n人事部長は、手帳を開いた。\n\n「それは、あなた一人のご意見ですか」\n\n丁寧な声だった。ペン先が、紙の上で止まっている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「俺一人の意見です」", "next": "union_solo_failure" },
      { "text": "「また来ます」と、答えずに部屋を出る", "next": "union_preparation_meeting" }
    ]
  },

  "union_nice_replies": {
    "title": "「いいね」",
    "text": "三日で、五人に声をかけた。みんな「いいね」と言ってくれた。\n\n「で、誰が入るって？」と同期が聞く。\n\n思い返してみる。「いいね」とは言われた。「入る」とは、誰も言っていない。\n\n「まあ、断られてもいないけどな」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "返事は待たず、三人で日曜に集まる", "next": "union_preparation_meeting" },
      { "text": "五人の返事を、もう少し待つ", "next": "union_info_leak" }
    ]
  },

  "union_preparation_meeting": {
    "title": "日曜のファミレス",
    "text": "日曜の昼、ファミレスに三人で集まった。本当なら、寝ていたい時間だ。\n\n「組合って、作ったら何ができるんですか」\n\n「会社と話し合いができる。残業代のこととか、土曜出勤のこととか」\n\n「今だって話せるだろ。聞いてもらえないだけで」\n\n同期の言葉に、少し笑った。そのとおりだ。\n\n三人とも、法律のことはほとんど知らない。何から始めればいいのだろう。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "三人の給与明細を集めて、明日、会社に言いに行く", "next": "union_ask_total" },
      { "text": "専務に、先に話しておく", "next": "union_senmu_listens" },
      { "text": "三人で、組合の作り方を調べる", "next": "union_registration_process" }
    ]
  },

  "union_ask_total": {
    "title": "「全部で、おいくらですか」",
    "text": "「未払いの残業代を、払ってください」\n\n人事部長は、うなずきながら聞いていた。\n\n「全部で、おいくらですか」\n\n三人で顔を見合わせた。誰も計算していなかった。\n\n「では、金額が分かったらまた。これは、今日お話しした記録です。三人とも、お名前だけ」\n\n怒られると思っていたから、拍子抜けした。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「持ち帰って読みます」と、紙を鞄に入れる", "next": "union_small_print" },
      { "text": "名前を書いて、計算してから出直す", "next": "union_legal_mistake" }
    ]
  },

  "union_small_print": {
    "title": "小さな字",
    "text": "帰りの電車で、持ち帰った紙を三人で読んだ。\n\nいちばん下に、小さな字があった。\n\n「今後、残業代の請求はしません」\n\n「……名前、書かなくてよかったっすね」と後輩が言った。\n\n怒られなかったから、いい人だと思いかけていた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "返事はしないで、組合の作り方を調べる", "next": "union_registration_process" },
      { "text": "この紙のことを、専務に話しに行く", "next": "union_senmu_listens" }
    ]
  },

  "union_senmu_listens": {
    "title": "「悪いようにはしない」",
    "text": "「君たちの気持ちは、よく分かるよ」\n\n専務は、最後まで話を聞いてくれた。この会社で、初めてのことだった。\n\n「私から、うまく言っておく。ところで、君のほかには、誰が困っているのかな」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「同期と、後輩です」と答える", "next": "union_crushed_early" },
      { "text": "「みんな困っています」とだけ答える", "next": "union_registration_process" }
    ]
  },

  "union_registration_process": {
    "title": "ひと月の勉強",
    "text": "「登録って、どこかに出しに行くんすか」\n\n「いらないんだってさ。その代わり、規約を作って、誰が組合員かをはっきりさせる。それから、会社に書面で知らせる」\n\n「会社に知らせるのか。わざわざ？」\n\n「知らせないと、話し合いを申し込めない」\n\n後輩は、ドリンクバーのコップを持ったまま、目を閉じかけていた。この一週間、毎日23時まで残っている。\n\n規約は、まだ半分しかできていない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "後輩がもたない。規約はあとにして、要求だけ先に出す", "next": "informal_group_failure" },
      { "text": "規約を作り終えてから、会社に知らせる", "next": "form_union_three" }
    ],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "union_senmu_listens",
          "text": "「みんな、か」\n専務は少し黙って、紙に何か書きつけた。\n「分かった。部長にも、それとなく聞いておくよ」\n何を聞くのかは、言わなかった。\n\n日曜のたびに集まって、ひと月かけて勉強した。"
        },
        {
          "text": "日曜のたびに集まって、ひと月かけて勉強した。"
        }
      ]
    }
  },

  "form_union_three": {
    "title": "三人の組合",
    "text": "俺と、同期と、後輩。三人で労働組合を作った。\n\n規約に名前を書く。委員長は俺になった。\n\n「委員長って感じじゃないよな、お前」\n\n「お前もだろ、書記長」\n\n後輩が笑った。三人で笑ったのは、いつ以来だろう。\n\n翌朝、人事部に書面を出した。人事部長は、二回読んでから顔を上げた。\n\n「……分かりました。お預かりします」\n\n丁寧な声だった。その日の昼には、部屋の誰も俺たちと目を合わせなくなった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "すぐに、残業代の団体交渉を申し入れる", "next": "company_union_busting" },
      { "text": "空気が落ち着くまで、少し待つ", "next": "union_quiet_weeks" }
    ]
  },

  "union_quiet_weeks": {
    "title": "静かな二週間",
    "text": "二週間、何も起きなかった。誰も何も言わない。仕事だけが、少しずつ増えた。\n\n人事部長が、机の横で足を止めた。\n\n「組合の形だと、こちらも構えてしまいます。いったん解散していただければ、ゆっくりお話を聞けるのですが」\n\n待っていた言葉に、聞こえた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "話を聞いてもらえるなら、いったん解散する", "next": "union_dissolution" },
      { "text": "解散はせず、日を決めて団体交渉を申し入れる", "next": "company_union_busting" }
    ]
  },

  "company_union_busting": {
    "title": "呼ばれた後輩",
    "text": "交渉を申し入れた次の日、後輩が人事部に呼ばれた。\n\n30分たって、真っ青な顔で戻ってきた。\n\n「『組合なんかやめて、真面目に仕事しろ』って。『将来のことも考えなさい』って」\n\n部長が、煙草の匂いをさせて通りかかる。\n\n「お前ら、組合ごっこしてるんだって？w」\n\n一番断れない人間から、先に狙われた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "二度と後輩を呼び出さないよう、人事部長に言いに行く", "next": "union_future_talk" },
      { "text": "言われたことを、日付と一緒に三人で書き残す", "next": "union_member_wavering" }
    ]
  },

  "union_future_talk": {
    "title": "「将来の相談です」",
    "text": "「脅してなどいませんよ。将来の相談に乗っただけです」\n\n人事部長は、書類から目を上げない。\n\n「あの子は、少し要領が悪いでしょう。来年も、ここにいられるといいですね」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "何も言い返さず、手帳に今の言葉を書く", "next": "union_member_wavering" },
      { "text": "「もう一度言ってください」と、机の向こうへ回る", "next": "union_behind_desk" }
    ]
  },

  "union_behind_desk": {
    "title": "机の向こう",
    "text": "俺は、机の向こうへ回った。人事部長が、初めて書類から目を上げた。\n\n「……何の、ことでしょう」\n\nさっきより、声が小さい。\n\n手が震えていた。怒っているのか、怖いのか、自分でも分からない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「あいつに謝れ」と、胸ぐらをつかむ", "next": "violent_confrontation" },
      { "text": "「今の言葉を、書きます」と、手帳を開く", "next": "union_member_wavering" }
    ]
  },

  "union_member_wavering": {
    "title": "切り崩し",
    "text": "次の週、同期が給湯室で言った。\n\n「主任にならないかって言われた。組合を抜けるならって」\n\n「……それで？」\n\n「まだ、何も言ってない」\n\n後輩も、うつむいたまま口を開いた。\n\n「俺は、ボーナスを出すって言われました。俺にだけ」\n\n今年のボーナスはカットのはずだ。赤字だから、と聞いていた。\n\n金はあったのだ。俺たちに払う気がなかっただけで。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「二人の気持ちで決めていい」と言う", "next": "union_up_to_you" },
      { "text": "「どうして組合を作ったんだっけ」と聞く", "next": "gather_union_evidence" },
      { "text": "「受けるふりをして、会社の考えを探ってほしい」と頼む", "next": "union_failed_bluff" }
    ]
  },

  "union_up_to_you": {
    "title": "「どっちでもいいのか」",
    "text": "「決めていいって」と同期が言った。「それ、俺たちがいなくても、いいってことか」\n\nそんなつもりではなかった。押しつけたくなかっただけだ。\n\n後輩が、こちらを見ている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「いてほしい。でも、決めるのは二人だ」", "next": "gather_union_evidence" },
      { "text": "「無理に付き合わせて、悪かった」", "next": "union_split" }
    ]
  },

  "union_failed_bluff": {
    "title": "ばれた嘘",
    "text": "人事部に行った後輩は、30分で戻ってきた。\n\n「すみません。俺、嘘つくの下手で。全部、ばれました」\n\n会社に、こちらの手の内を知られた。交渉の日は、もう近い。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「次は、もっとうまくやってくれ」", "next": "union_internal_conflict" },
      { "text": "「頼んだ俺が悪い」", "next": "gather_union_evidence" }
    ]
  },

  "gather_union_evidence": {
    "title": "三枚の明細",
    "text": "ファミレスの机に、三人の給与明細を並べた。\n\n残業代、110円。110円。110円。\n\n「見事にそろってるな」と同期が言った。それから、長い息を吐いた。\n\n「主任になったら、これを誰かに渡す側になるんだよな」\n\n次は、働いた時間が分かる記録を、三人分そろえる。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "三人で、自分の手元にある記録を持ち寄る", "next": "union_legal_support" },
      { "text": "二人を危ない目にあわせないよう、俺が夜に残って記録を写す", "next": "union_night_copy" }
    ],
    "arrival": {
      "at": 106,
      "lines": [
        {
          "ifPassed": "union_failed_bluff",
          "text": "「俺、ちゃんと断ってきました」と後輩が言った。「ばれたあとじゃ、かっこつかないっすけど」"
        },
        {
          "ifPassed": "union_up_to_you",
          "text": "「俺、断ってきます」と後輩が言った。「一人だけもらっても、使えないっすよ」"
        },
        {
          "text": "「どうして作ったかって聞かれて、考えたんすけど」と後輩が言った。「一人じゃ、何も言えなかったからっす。俺、断ってきます。一人だけもらっても、使えないっすよ」"
        }
      ]
    }
  },

  "union_night_copy": {
    "title": "夜のフロア",
    "text": "誰もいないフロアで、棚の勤怠表を開いた。自分の名前の行を、一日ずつ書き写す。\n\n三か月分で、手が痛くなった。あと半年分ある。\n\nエレベーターの音がした。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "次はいつ見られるか分からない。残りも写す", "next": "evidence_discovered" },
      { "text": "ここまでにして、足りない分は三人で持ち寄る", "next": "union_legal_support" }
    ]
  },

  "union_legal_support": {
    "title": "段ボール箱ひとつの記録",
    "text": "退社の時刻。深夜に送ったメール。タクシーの領収書。三人分を合わせると、段ボール箱ひとつになった。\n\n交渉の日が近づいたころ、人事部長から連絡が来た。\n\n「大ごとにせず、一人5万円で終わりにしませんか」\n\n5万円。あの明細の、何百か月分だろう。\n\n「欲しいっすね、5万円」後輩が正直に言って、三人とも黙った。\n\n会社側は、弁護士を連れてくるらしい。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士に払う金はない。三人だけで行く", "next": "union_day_before" },
      { "text": "「欲しいけど、断ろう」と言って、弁護士を探す", "next": "union_ready_paper", "ifPassed": "union_senmu_listens" },
      { "text": "「欲しいけど、断ろう」と言って、弁護士を探す", "next": "demand_overtime_pay", "unlessPassed": "union_senmu_listens" }
    ]
  },

  "union_day_before": {
    "title": "前の日の打ち合わせ",
    "text": "交渉の前の日、「打ち合わせ」と言われて会議室に呼ばれた。会社の弁護士が座っていた。\n\n「計算を見ました。割増の分が抜けていますね」\n\nどこが抜けているのか、三人とも分からなかった。\n\n「一人5万円は、今日までのお話です。明日からは、一円も約束できません」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "こちらも弁護士に見せてから、返事をする", "next": "union_ready_paper", "ifPassed": "union_senmu_listens" },
      { "text": "こちらも弁護士に見せてから、返事をする", "next": "demand_overtime_pay", "unlessPassed": "union_senmu_listens" },
      { "text": "明日ゼロになるよりはいい。5万円で決める", "next": "weak_union_settlement" }
    ]
  },

  "union_ready_paper": {
    "title": "用意されていた紙",
    "text": "団体交渉の日が来た。\n\n会議室の向かいには、人事部長、専務、部長、それに会社の弁護士。専務は、俺と目を合わせない。\n\n俺たちの隣には、相談に乗ってくれた弁護士が座った。費用は、三人で分けて少しずつ払う約束にした。\n\n「残業代の、未払い分の支払いを求めます」\n\n言い終わる前に、人事部長が紙を一枚、机に置いた。\n\n「残業には、部長の許可が要ります。許可のない残業に、お支払いはできません」\n\n初めて見る決まりだった。紙の日付は、俺が専務に相談した、次の週だった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「では、この日付より前の分から始めます」と、記録を読み上げる", "next": "first_negotiation_tactics" },
      { "text": "「許可も何も、残れと言ったのは部長です」", "next": "union_he_said" }
    ]
  },

  "demand_overtime_pay": {
    "title": "団体交渉の日",
    "text": "団体交渉の日が来た。\n\n会議室の向かいには、人事部長、専務、部長、それに会社の弁護士。専務は話が始まってからずっと、部長の顔ばかり見ている。\n\n俺たちの隣には、相談に乗ってくれた弁護士が座った。費用は、三人で分けて少しずつ払う約束にした。\n\n「残業代の、未払い分の支払いを求めます」\n\n声が裏返った。部長が鼻で笑う。\n\n「払ってるだろ、残業代。明細に書いてあるじゃん」\n\n専務が、小さくうなずいた。\n\n「だいたい、好きで残ってたんだろ？」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「残れと言ったのは、部長です」と言い返す", "next": "union_he_said" },
      { "text": "何も言い返さず、明細を渡して「読み上げてください」と言う", "next": "union_read_payslip" }
    ]
  },

  "union_he_said": {
    "title": "言った、言わない",
    "text": "「残れなんて、一度も言ってないぞ」\n\n部長は、本当に不思議そうな顔をした。\n\n「今日中にやれ、とは言ったけどな」\n\n専務がうなずく。時計は、もう30分進んでいた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「認めるまで、次の話には進みません」", "next": "union_bargaining_breakdown" },
      { "text": "「では、記録を見てください」と、箱を開ける", "next": "first_negotiation_tactics" }
    ]
  },

  "union_read_payslip": {
    "title": "読み上げてください",
    "text": "何も言わずに、給与明細を部長の前に置いた。\n\n「読み上げてください」\n\n「はあ？」\n\n専務が、明細と部長の顔を見比べた。部長は仕方なく、紙を持ち上げた。\n\n「残業代……ひゃく、じゅうえん」\n\n会議室が、静かになった。読んだ本人が、いちばん驚いた顔をしていた。\n\n続けて、記録を一日ずつ読み上げた。\n\n4月3日、23時12分。4月4日、22時40分。4月5日は、土曜日。\n\n読み上げていくうちに、声の震えが止まった。\n\n同席の弁護士が続ける。「残業には、2割5分以上を上乗せした賃金が必要です。労働基準法に書いてあります」\n\n会社の弁護士は、メモを取る手を止めた。人事部長が咳払いをする。\n\n「お気持ちは分かります。ですが、会社は赤字です。払えば、会社が潰れます。そうなれば、皆さんの仕事もなくなりますよ」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「先に、会社の勤怠表と見比べてください」と、夜に写した紙を出す", "next": "union_same_numbers", "ifPassed": "union_night_copy" },
      { "text": "「分割でもいいので、全額払ってください」", "next": "union_smiling_promise" },
      { "text": "「次までに、払える額を出してください」", "next": "union_same_amount" },
      { "text": "「赤字だと分かる資料を見せてください」", "next": "union_junior_hides", "ifPassed": "union_failed_bluff" },
      { "text": "「赤字だと分かる資料を見せてください」", "next": "company_divide_strategy", "unlessPassed": "union_failed_bluff" }
    ]
  },

  "first_negotiation_tactics": {
    "title": "一日ずつ読み上げる",
    "text": "4月3日、23時12分。4月4日、22時40分。4月5日は、土曜日。\n\n読み上げていくうちに、声の震えが止まった。\n\n同席の弁護士が続ける。「残業には、2割5分以上を上乗せした賃金が必要です。労働基準法に書いてあります」\n\n会社の弁護士は、メモを取る手を止めた。人事部長が咳払いをする。\n\n「お気持ちは分かります。ですが、会社は赤字です。払えば、会社が潰れます。そうなれば、皆さんの仕事もなくなりますよ」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「先に、会社の勤怠表と見比べてください」と、夜に写した紙を出す", "next": "union_same_numbers", "ifPassed": "union_night_copy" },
      { "text": "「分割でもいいので、全額払ってください」", "next": "union_smiling_promise" },
      { "text": "「次までに、払える額を出してください」", "next": "union_same_amount" },
      { "text": "「赤字だと分かる資料を見せてください」", "next": "union_junior_hides", "ifPassed": "union_failed_bluff" },
      { "text": "「赤字だと分かる資料を見せてください」", "next": "company_divide_strategy", "unlessPassed": "union_failed_bluff" }
    ]
  },

  "union_same_numbers": {
    "title": "同じ数字",
    "text": "会社の弁護士が、勤怠表を開いた。俺の写した紙と、一行ずつ見比べていく。\n\n夜のフロアで写した三か月分だ。どの行も、同じ数字だった。\n\n「……時間については、争いません」\n\n人事部長が、驚いて隣を見た。\n\n「赤字の話、まだ終わってないよな」と、同期が小声で言う。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「時間を認めるなら、いくら払えますか」", "next": "union_same_amount" },
      { "text": "「赤字の話を聞かせてください」と、同期に任せる", "next": "cut_executive_pay" }
    ]
  },

  "union_smiling_promise": {
    "title": "笑顔の約束",
    "text": "弁護士が先に帰ったあと、人事部長が追いかけてきた。\n\n「分割で、全額お支払いします。来月からで、いかがですか」\n\n後輩が、小さく拳を握った。\n\n「書類は、あとでお送りしますね」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「書類を見てから、お返事します」", "next": "union_junior_hides", "ifPassed": "union_failed_bluff" },
      { "text": "「書類を見てから、お返事します」", "next": "company_divide_strategy", "unlessPassed": "union_failed_bluff" },
      { "text": "「ありがとうございます」と頭を下げる", "next": "union_verbal_promise" }
    ]
  },

  "union_same_amount": {
    "title": "同じ額",
    "text": "「精一杯の額です」と出された紙には、一人5万円とあった。交渉の前に聞いた額と、同じだった。\n\n「俺、もうそれでもいいかもしれないです」\n\n後輩の目の下が、黒かった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "後輩を休ませたい。ここで決める", "next": "weak_union_settlement" },
      { "text": "「三人で決めたことだ。最後まで聞こう」と続ける", "next": "union_junior_tired" },
      { "text": "後輩を先に帰して、二人で続ける", "next": "union_two_remain" }
    ]
  },

  "union_junior_tired": {
    "title": "「大丈夫っす」",
    "text": "説明は、一時間たっても同じ所を回っていた。\n\n隣で、椅子が鳴った。後輩が、机に手をついている。\n\n「大丈夫っす。三人でって、決めたんで」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "今日はもう止めて、三人で帰る", "next": "union_junior_hides", "ifPassed": "union_failed_bluff" },
      { "text": "今日はもう止めて、三人で帰る", "next": "company_divide_strategy", "unlessPassed": "union_failed_bluff" },
      { "text": "「あと少しだから」と、続ける", "next": "union_just_a_little" }
    ]
  },

  "union_two_remain": {
    "title": "「お一人、減りましたね」",
    "text": "「先に帰って、寝ろ。ここは二人でやる」\n\n「でも、三人でって」\n\n「三人で続けるために、今日は帰れ」\n\n後輩が出ていくと、人事部長がペンを置いた。\n\n「お一人、減りましたね」\n\n「寝に行っただけです」と同期が言った。「続き、どうぞ」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「なぜ前と同じ額なのか、説明してください」", "next": "union_junior_hides", "ifPassed": "union_failed_bluff" },
      { "text": "「なぜ前と同じ額なのか、説明してください」", "next": "company_divide_strategy", "unlessPassed": "union_failed_bluff" },
      { "text": "これ以上は長引かせられない。二人で、この額に決める", "next": "weak_union_settlement" }
    ]
  },

  "company_divide_strategy": {
    "title": "後輩だけへの誘い",
    "text": "次の交渉でも、頼んだ答えは出てこないまま、休憩になった。\n\n廊下で、人事部長が後輩に何か話している。戻ってきた後輩は、椅子に座らなかった。\n\n「俺の分だけ、今日払うって言われました。先輩たちには言うなって」\n\n言うなと言われたことを、後輩は言った。\n\n手が震えていた。それでも、黙って受け取っては来なかったのだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "抗議して、今日の交渉を打ち切る", "next": "union_walkout" },
      { "text": "三人一緒でなければ受けない、と会社に返す", "next": "cut_executive_pay" }
    ]
  },

  "union_junior_hides": {
    "title": "何でもないっす",
    "text": "次の交渉でも、頼んだ答えは出てこないまま、休憩になった。\n\n廊下で、人事部長が後輩に何か話している。戻ってきた後輩は、俺のほうを見ないで座った。\n\n「お前、さっき何か言われたろ」と同期が聞いた。\n\n「……何でもないっす」\n\n前に嘘を頼んだとき、後輩は隠しきれなかった。今も、隠しきれていない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「言いたくなったらでいい」と、交渉に戻る", "next": "union_junior_alone" },
      { "text": "「俺たちには言うな、って言われたのか」と聞く", "next": "union_junior_tells" }
    ]
  },

  "union_junior_tells": {
    "title": "膝の上の手",
    "text": "後輩は、膝の上で手を握っていた。\n\n「俺の分だけ、今日払うって。先輩たちには言うなって」\n\n少し黙ってから、続けた。\n\n「俺が何かすると、また全部ばれて、負けるって思って」\n\n休憩は、もう終わる。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "後輩が限界だ。今日はここで切り上げる", "next": "union_walkout" },
      { "text": "三人一緒でなければ受けない、と会社に返す", "next": "cut_executive_pay" }
    ]
  },

  "union_walkout": {
    "title": "次の日程",
    "text": "立ち上がると、弁護士が小声で言った。「次の日を決めずに帰ると、長引きます」\n\n人事部長は、もう書類をそろえ始めている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「誘いをやめるなら、続けます」と席に戻る", "next": "cut_executive_pay" },
      { "text": "「後輩に謝るまで、次の日は決めません」", "next": "union_bargaining_breakdown" }
    ]
  },

  "cut_executive_pay": {
    "title": "「全員クビにしてやる！」",
    "text": "同期が言った。いつもの軽い調子だった。\n\n「それと、1時間以上の煙草休憩は、給料から引いてるんですか」\n\n部長の顔が、真っ赤になった。\n\n「お前ら、全員クビにしてやる！」\n\n会議室が静かになった。机の上では、始まる前に断って置いた録音機が、赤く光っている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「今の発言も、記録に残してください」と言う", "next": "recording_evidence_timing" },
      { "text": "休憩を取って、三人で録音を聞き直す", "next": "union_recording_power" }
    ],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "union_walkout",
          "text": "人事部長は、少し間を置いた。\n\n「……個別のお話は、取り下げます。ただ、会社は赤字です。これ以上は出せません」\n\n「赤字なら、役員の報酬は減らしたんですか」"
        },
        {
          "ifPassed": "union_junior_tells",
          "text": "人事部長は、ペンを置いた。\n\n「三人分となると、出せません。会社は赤字ですから」\n\n「赤字なら、役員の報酬は減らしたんですか」"
        },
        {
          "ifPassed": "company_divide_strategy",
          "text": "人事部長は、ペンを置いた。\n\n「三人分となると、出せません。会社は赤字ですから」\n\n「赤字なら、役員の報酬は減らしたんですか」"
        },
        {
          "text": "「赤字なら、役員の報酬は減らしたんですか」"
        }
      ]
    }
  },

  "union_recording_power": {
    "title": "切り札",
    "text": "部長の怒鳴り声が、小さな機械から流れた。\n\n「これを流したら、部長は終わりだな」と同期が言った。\n\n「みんなにも、聞いてほしいっす」\n\n俺も、そう思った。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "払わなければ公開する、と会社に伝える", "next": "evidence_backfire" },
      { "text": "録音は弁護士に預けて、交渉に戻る", "next": "recording_evidence_timing" }
    ]
  },

  "recording_evidence_timing": {
    "title": "専務が口を開く",
    "text": "次の交渉に、部長はいなかった。\n\n「部長には、席を外してもらいました」\n\nそう言ったのは専務だった。交渉の席で、この人が自分から話すのは初めてだった。\n\n会社の弁護士が、静かに言う。「組合を理由に辞めさせることは、法律で禁じられています。先日の発言は、なかったことにしていただけませんか」\n\n部長の一言で、立場が入れ替わっていた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「なかったことにする代わりに、部長を辞めさせてください」", "next": "union_boss_first" },
      { "text": "「なかったことにはしません。未払い分の全額を払ってください」", "next": "negotiation_final_stage" },
      { "text": "「人事部長の言葉も、ここにあります」と、手帳を開く", "next": "union_notebook_line", "ifPassed": "union_future_talk" }
    ]
  },

  "union_notebook_line": {
    "title": "手帳の一行",
    "text": "「『あの子は、少し要領が悪いでしょう。来年も、ここにいられるといいですね』」\n\n日付と時刻も読んだ。後輩が、顔を上げた。後輩には、話していない言葉だった。\n\n「将来の相談ですよ」と人事部長が言った。\n\n「相談だったんですか」\n\n聞いたのは、専務だった。人事部長は、答えなかった。\n\n「……もう、一人では呼ばせません」と、専務が言った。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「それも書類に入れてください。未払い分の全額と一緒に」", "next": "negotiation_final_stage" },
      { "text": "「後輩に謝ってください。お金の話は、そのあとです」", "next": "union_bargaining_breakdown" }
    ]
  },

  "union_boss_first": {
    "title": "「金額の話なら」",
    "text": "専務は、しばらく黙っていた。\n\n「……それは、私一人では」\n\n会社の弁護士が続けた。「金額の話なら、今日まとまります。部長の処分は、お約束できません」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「では、全額を払ってください」", "next": "negotiation_final_stage" },
      { "text": "「部長が先です。金額は、そのあとで」", "next": "union_bargaining_breakdown" }
    ]
  },

  "negotiation_final_stage": {
    "title": "口止めの条件",
    "text": "人事部長が言った。後輩が、俺の袖をつかんだ。\n\n「ただし、条件があります。このことは、他の社員には話さないでください」\n\n三人の分は払う。だから、黙っていろ。\n\n他の席にも、同じような明細は配られている。あの人たちは、何も知らないままだ。\n\n「お三方には、悪い話ではないでしょう」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "休憩をもらって、弁護士の意見を聞く", "next": "union_safe_answer" },
      { "text": "「三人で考えさせてください」と持ち帰る", "next": "union_way_home" },
      { "text": "「その条件は、受けられません」", "next": "win_overtime_pay" }
    ],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "union_notebook_line",
          "text": "「全額、お支払いします」"
        },
        {
          "ifPassed": "union_boss_first",
          "text": "「全額、お支払いします」"
        },
        {
          "text": "会社の弁護士が、何か言いかけた。専務が、手で止めた。\n\n「払いましょう。あの発言は、取り消せません」\n\n人事部長は、しばらく専務の顔を見ていた。それから、書類をめくった。\n\n「全額、お支払いします」"
        }
      ]
    }
  },

  "union_safe_answer": {
    "title": "安全な答え",
    "text": "「全額です。受けたほうが、安全です」\n\n弁護士は、迷わなかった。\n\n「断れば、裁判になるかもしれません。長くかかります」\n\n正しいことを言っているのは、分かった。この人は、俺たち三人のために来ている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「三人のほかの人は、どうなりますか」と聞いて、条件を断る", "next": "win_overtime_pay" },
      { "text": "「安全なほうで、お願いします」", "next": "small_union_success" }
    ]
  },

  "union_way_home": {
    "title": "帰り道",
    "text": "「俺たち、よくやったよな」と同期が言った。\n\n全額だ。断る理由を探すほうが、難しい。\n\n「違う部署の人たち、俺たちが目を付けられてたとき、何も言わなかったっすよね」\n\n後輩は、責めるふうでもなく言った。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「三人で始めたことだ。三人で終わろう」", "next": "small_union_success" },
      { "text": "「俺たちも、少し前までは何も言わなかった」", "next": "win_overtime_pay" }
    ]
  },

  "win_overtime_pay": {
    "title": "桁の違う明細",
    "text": "長い沈黙のあと、専務が言った。\n\n「……条件は、外してください。払いましょう」\n\n次の給料日、明細を開いた。桁が、いくつも違っていた。\n\n「印刷ミスじゃないよな」と同期が言った。後輩は、明細を何度も見て、鼻をすすった。\n\nその日の帰り、廊下で呼び止められた。違う部署の、名前も知らない人だった。\n\n「組合って、俺でも入れますか」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [
      { "text": "声をかけてくれた人から、順に会う", "next": "union_expansion_planning" },
      { "text": "まだ知らない人にも届くように、全社員へメールを書く", "next": "premature_expansion" }
    ],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "union_safe_answer",
          "text": "「三人のほかの人は、どうなりますか」\n\n弁護士は、少し黙った。「私がお受けしているのは、三人の分です。ほかの方の分は、お約束できません」\n\n会議室に戻って、条件は受けられない、と伝えた。"
        },
        {
          "text": "条件は受けられない、と伝えた。"
        }
      ]
    }
  },

  "union_expansion_planning": {
    "title": "昼休みに一人ずつ",
    "text": "昼休みに一人ずつ会った。話を聞くだけの日もあった。\n\nある日、向かいに座ったのは、いつも定時で帰る人だった。\n\n「俺は残業してないから、関係ないと思ってた」\n\nその人は、明細を机に置いた。\n\n「でも、ボーナスはカットされた。土曜も出てる。関係なくなかったよ」\n\n半年で、組合員は20人になった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [
      { "text": "20人いれば、会社も無視できない。一日、全員で仕事を止めよう", "next": "union_six_hands" },
      { "text": "まだ待つ。このまま一人ずつ増やしていく", "next": "union_step_in" }
    ]
  },

  "union_six_hands": {
    "title": "手を挙げた六人",
    "text": "「やりましょう」と手を挙げたのは、六人だった。\n\n残りの人は、机を見ている。反対とも、怖いとも、言わない。\n\n「六人でも、やれば変わるんじゃないですか」と後輩が言った。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "全員が残れるほうを選び、今回はやめる", "next": "union_step_in" },
      { "text": "やると言ってくれた六人で、仕事を止める", "next": "union_six_strike" }
    ]
  },

  "union_step_in": {
    "title": "委員長の俺に",
    "text": "廊下で、部長の声がした。違う部署の部長を、壁ぎわで問い詰めている。\n\n「お前んとこの若いのも、組合に入ったらしいな。誰だよ。名前、言えよ」\n\n通りかかった人が足を止めて、すぐに目をそらしていく。\n\nその部署の組合員が、動けずに立っていた。俺と、目が合った。\n\n「組合のことなら、委員長の俺に聞いてください」\n\n廊下が、静かになった。\n\n「……お前には、関係ないだろ」\n\n「組合のことなら、関係あります」\n\n通りかかった人たちが、もう目をそらしていなかった。部長は舌打ちをして、煙草を持って出ていった。\n\n次の日、仕事を外されたのは、俺だけだった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "労働委員会に、組合への嫌がらせだと申し立てる", "next": "company_reform_negotiation" },
      { "text": "俺だけで済むなら、黙って座っている", "next": "management_resistance" }
    ]
  },

  "management_resistance": {
    "title": "仕事を外される仲間",
    "text": "次の週から、違う部署の組合員も、仕事を外された。\n\n「抜けたい」という連絡が、三人から続けて来た。\n\n「すみません。家族がいるので」\n\n責められるわけがない。俺だって、怖くなかった日は一日もない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「抜けても大丈夫です」と伝え、俺の名前だけで労働委員会に申し立てる", "next": "company_reform_negotiation" },
      { "text": "「家族のためにも、残ったほうがいい」と説得する", "next": "union_right_argument" },
      { "text": "これ以上は巻き込めない。三人の組合に戻る", "next": "small_union_success" }
    ]
  },

  "union_right_argument": {
    "title": "正しい説得",
    "text": "残業代のこと。法律のこと。会社は辞めさせられないこと。全部、正しく説明した。\n\n「分かってます。正しいのは、分かってるんです」\n\nその人は、鞄を膝に抱えたままだった。隣で、同期が黙って聞いている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「分かっているなら、どうして抜けるんですか」", "next": "union_internal_conflict" },
      { "text": "「すみません。先に、困っていることを聞かせてください」", "next": "company_reform_negotiation" }
    ]
  },

  "company_reform_negotiation": {
    "title": "「何から変えればいいですか」",
    "text": "しばらくして、専務が一人で来た。部長は一緒ではなかった。\n\n「私は、ずっと部長に任せきりでした」\n\nそれは、みんな知っている。\n\n「何から変えればいいですか」\n\nそれを聞かれたのは、この会社に入って初めてだった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [
      { "text": "「みんな待っています。残業も土曜も、来月からやめてください」", "next": "union_poster_reform" },
      { "text": "「最初は残業から。土曜と飲み会は、その次に」", "next": "company_wide_union" }
    ],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "union_right_argument",
          "text": "「残って、また仕事を外されたら、家で何て言えばいいのか」\n\nその人は、ぽつりと言った。すぐに答えられることではなかった。\n\n「抜けても大丈夫です。話を聞かせてくれて、ありがとうございます」\n\nそのあと、俺の名前で労働委員会に申し立てた。組合への嫌がらせがあったかどうかを調べる所だ。会社にも、書類の提出が求められた。"
        },
        {
          "text": "労働委員会に申し立てた。組合への嫌がらせがあったかどうかを調べる所だ。会社にも、書類の提出が求められた。"
        }
      ]
    }
  },

  "company_wide_union": {
    "text": "1年たった。\n\n組合員は、社員の半分を超えた。残業代は働いた分だけ明細に載る。土曜出勤はなくなった。飲み会は、行きたい人だけが行く。毎年夏になぜか開かれていた忘年会も、今年はなかった。\n\n全部が良くなったわけではない。忙しい日はあるし、部長はまだ部長だ。ただ、煙草休憩から15分で戻ってくるようになった。\n\n17時。後輩が席を立った。\n\n「お先に失礼します」\n\n大きな声だった。何人かが「お疲れ」と返す。\n\n同期が囁く。「今週の土曜、何する？」\n\nしばらく考えて、笑ってしまった。休みの日に何をするのか、すぐには思いつかなかった。\n\n「海でも行くか。三人で」\n\n【グッドエンド：労働組合で会社改革成功】",
    "background": "/images/bg/beach.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [],
    "traces": {
      "at": 154,
      "lines": [
        {
          "ifPassed": "union_notebook_line",
          "text": "あの手帳は、後輩が使っている。来年の予定が、もう書いてあった。"
        },
        {
          "ifPassed": "union_junior_tells",
          "text": "後輩は、何か言われると、その日のうちに話しに来る。「どうせばれるんで、先に言います」"
        },
        {
          "ifPassed": "union_same_numbers",
          "text": "月の終わりに、勤怠表が全員に配られるようになった。もう、夜に書き写さなくていい。"
        },
        {
          "ifPassed": "union_step_in",
          "text": "廊下で動けずにいた人が、今は、新しく入った人の話を聞いている。"
        },
        {
          "ifPassed": "union_senmu_listens",
          "text": "専務は、もう「うまく言っておく」とは言わない。聞いたことはその場で紙に書いて、俺たちにも渡す。"
        },
        {
          "ifPassed": "union_right_argument",
          "text": "鞄を膝に抱えていた人は、組合を抜けた。それでも昼休みに、ときどき隣で弁当を食べている。"
        },
        {
          "ifPassed": "management_resistance",
          "text": "仕事を外されていた人の机に、また書類が積まれている。「多すぎますよ」と、少しうれしそうに言う。"
        }
      ]
    }
  },

  "union_solo_failure": {
    "text": "「そうですか。他の方からは、伺っていませんね」\n\n手帳が閉じられた。それで終わりだった。\n\n二人には「やっぱりやめた」と言った。巻き込んで、二人まで潰されたら申し訳ない。\n\n給湯室の前を通ると、同期と後輩の話し声が聞こえた。\n\n「先輩、なんでやめたんですかね」\n\n「さあな。俺たちじゃ、頼りにならなかったんだろ」\n\nドアは、開けられなかった。\n\n【バッドエンド：一人で抱え込み組合が成立せず空回り】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_info_leak": {
    "text": "返事の代わりに、部長が俺の机に来た。\n\n「組合、作るんだって？ 俺も入れてくれよw」\n\n誰が話したのかは、分からない。悪気はなかったのかもしれない。\n\n翌週、異動の紙が配られた。同期は県外の営業所。後輩は倉庫。俺は、一人だけの部屋になった。\n\n「組合とは関係ありません。人員の見直しです」と人事部長は言った。\n\nまだ、組合はできていなかった。規約も、名簿も、何も残していなかった。だから、関係があると言い返せるものも、何もなかった。\n\n【バッドエンド：情報漏洩で組合が潰される】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_legal_mistake": {
    "text": "三人とも、名前を書いた。早く部屋を出たかった。\n\n「思ったより、話の分かる人だったな」と同期が言った。\n\n帰りの電車で、控えの紙を読み返した。いちばん下に、小さな字があった。\n\n「今後、残業代の請求はしません」\n\n隣で、後輩が眠っている。起こせなかった。\n\n【バッドエンド：法的知識不足で組合活動失敗】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_crushed_early": {
    "text": "「そうか、あの二人もか。悪いようにはしないよ」\n\nほっとして部屋を出た。\n\n夕方、部長に三人とも呼ばれた。\n\n「専務から聞いたぞ。会社に不満があるんだってなあ」\n\n部長の言うがまま。同期が言っていたとおりだった。\n\nその日から、俺たちの仕事だけが倍になった。ひと月後、後輩が辞め、同期も辞めた。\n\n廊下ですれ違うと、専務は今も、すまなそうに笑う。\n\n【バッドエンド：会社に先手を打たれて組合潰される】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "informal_group_failure": {
    "text": "「組合として、残業代の話をしに来ました」\n\n「規約を見せていただけますか」\n\n「……まだ、作っている途中です」\n\n「では、まだ組合ではなく、どなたかのご相談ですね。どなたの、ご相談ですか」\n\n人事部長は、手帳を開いた。\n\n後ろの二人を、組合員だとは言えなかった。まだ規約も名簿もない。言えば、二人だけが目を付けられる。\n\n「……俺の、相談です」\n\n「そうですか。では、個人のご相談として承ります」\n\n手帳が閉じられた。\n\n次の月、俺の評価だけが下がった。二人は何も言わなかった。俺も、何も言えなかった。日曜のファミレスには、もう誰も行っていない。\n\n【バッドエンド：名前を言えなかった組合】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "violent_confrontation": {
    "text": "人事部長の顔から、余裕が消えた。\n\n「わ、分かりました。謝ります。謝りますから」\n\n後輩が、顔を上げた。\n\n湯気の立つ茶が、床にこぼれた。\n\nすぐに手を離した。でも、もう遅かった。\n\n俺は解雇された。組合の委員長が人事部長につかみかかった。その話だけが会社に残り、残業代の話は消えた。\n\n後輩からメッセージが届いた。\n\n「俺のせいで、すみません」\n\n違う、と打った。送る前に、画面が涙で見えなくなった。\n\n【バッドエンド：暴力沙汰で解雇】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_dissolution": {
    "text": "「いったん、解散しよう」\n\n俺が言うと、同期は「そうか」とだけ言った。後輩は、何か言いかけて、うなずいた。\n\n人事部長に、解散すると伝えた。\n\n「賢明なご判断です」\n\nゆっくり話を聞く、という話は、それきり出なかった。\n\n次の日から、部長は機嫌が良かった。\n\n「いやあ、一時はどうなるかと思ったよ。じゃあ、これ。三人で今日中な」\n\n机に、資料の束が置かれた。前より、ずっと厚い。\n\n一度あきらめた人間には、もう遠慮はいらないのだ。\n\n22時。三人で並んで、残業パンを食べた。誰も、あの規約の話はしなかった。\n\n【バッドエンド：会社の圧力に屈して組合解散】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_split": {
    "text": "優しい言葉のつもりだった。\n\n後輩は「……はい」と答えて、しばらく俺の顔を見ていた。引き止めてほしかったのだと気づいたのは、ずっと後だ。\n\nひと月後、同期は主任になった。\n\n「悪いな」と同期は言った。「これ、今日中に頼む」\n\n部長の束が、同期の手を通って、俺の机に置かれた。\n\n組合員は、俺一人になった。一人では、もう組合とは呼べない。\n\n【バッドエンド：組合分裂で孤立無援】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_junior_alone": {
    "text": "「……はい」と後輩は答えて、少しだけ笑った。\n\n次の交渉の日、後輩の席は空いていた。\n\n「お一人は、もう解決しましたので」\n\n人事部長が、後輩の名前の入った紙を机に置いた。\n\n「残りのお二人は、どうされますか」\n\n同期が、空いた椅子を見ている。\n\n夜、後輩からメッセージが届いた。\n\n「俺がいると、また足を引っ張ると思って」\n\n嘘を頼んだのは、俺だ。あの日、「頼んだ俺が悪い」と言った。それで、伝わったつもりでいた。\n\n【バッドエンド：言えなかった誘い】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_internal_conflict": {
    "text": "そのまま次の話に移ろうとしたとき、同期が、ゆっくり立ち上がった。\n\n「お前さ。今の言い方、部長にそっくりだぞ」\n\n返す言葉がなかった。\n\n「すみません」と、小さな声がくり返している。謝らせたかったわけではない。\n\n次の集まりには、誰も来なかった。\n\n会社は、もう何もしてこなかった。する必要がなくなったのだ。\n\n組合を壊したのは、会社ではなかった。\n\n【バッドエンド：内部対立で組合崩壊】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [],
    "arrival": {
      "at": 0,
      "lines": [
        {
          "ifPassed": "union_right_argument",
          "text": "その人は、何も言わずにうつむいた。言い負かした。少しだけ、そう思ってしまった。"
        },
        {
          "text": "後輩は「はい」と頭を下げた。俺が頼んだことには、誰も触れなかった。少しだけ、楽だった。"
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

  "union_just_a_little": {
    "text": "後輩は、うなずいた。\n\n20分後、椅子から落ちた。\n\n救急車を呼んだのは、専務だった。\n\n病院の廊下で、同期が言った。\n\n「あいつ、昨日も23時まで残ってたんだぞ。知ってたか」\n\n知っていた。知っていて、あの椅子に座らせていた。\n\n「今日中に」と部長は言う。「あと少しだから」と、俺は言った。どちらも、後輩が断れない言い方だった。\n\n【バッドエンド：あと少しだから】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_verbal_promise": {
    "text": "翌月、一回目が振り込まれた。三人で、残業パンではない夕飯を食べた。\n\nその次の月、給料はまた元に戻っていた。\n\n「分割のお約束？ 書類は、ありますか」\n\n人事部長は、あの日と同じ笑顔だった。\n\n頭まで下げたのは、俺のほうだった。\n\n【バッドエンド：口約束の分割払い】",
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
    "text": "月曜の朝、六人は席に着かなかった。会社の前に、並んで立った。\n\n窓から、残った組合員がこちらを見ていた。六人分の仕事は、その人たちに回されていた。\n\n「あいつらのせいで、今日は帰れないなあ」\n\n部長は、そう言って席を回ったらしい。\n\n次の週、「抜けたい」という連絡が、続けて来た。\n\n六人とも、間違ったことをしたとは思っていない。ただ、机を見ていた人たちに、どうして黙っているのかを、誰も聞かなかった。\n\n【バッドエンド：六人のストライキ】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "small_union_success": {
    "text": "三人の明細にだけ、正しい残業代が載るようになった。\n\n俺たちの机には、もう束が置かれない。17時に帰れる。タクシー代の心配もしなくていい。\n\n22時、忘れ物を取りに会社へ戻った。\n\nフロアの明かりがついていた。違う部署の新人が、一人でパンを食べながら画面に向かっている。\n\n「お疲れ様です」と、その子は笑った。「大丈夫です。もう少しなんで」\n\n残業代はいくらだ、とは聞けなかった。答えは知っている。\n\n「無理するなよ」\n\nそう言って、忘れ物を持って、帰った。\n\n【バッドエンド：小さな成功に満足して全社改革を放棄】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_bargaining_breakdown": {
    "text": "「話し合いになりませんね」\n\n人事部長が書類をそろえた。その手つきが、どこかほっとして見えた。\n\n次の交渉の日は、なかなか決まらなかった。「担当者の都合がつかない」という返事が、何度も届く。\n\nふた月が過ぎた。同期は「まだやるのか」と言い、後輩は何も言わなくなった。\n\n会社は、俺たちが疲れるのを待っている。分かっているのに、怒る力がもう残っていない。\n\n部長が煙草を持って、机の横を通り過ぎた。\n\n「組合ごっこ、もう終わり？w」\n\n言い返す言葉は、あの日に全部使ってしまっていた。\n\n【バッドエンド：話し合いの席を失う】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_poster_reform": {
    "text": "専務は、うなずいて帰っていった。\n\n翌月、廊下に貼り紙が出た。「残業禁止。土曜出勤禁止。飲み会禁止」\n\n17時に全員が打刻をして、席に戻った。仕事の量は、何も変わっていない。\n\n「全部、変えました」と専務が言った。本気で、そう思っている顔だった。\n\nもう一度話し合いを申し込むと、人事部長が出てきた。\n\n「残業も、土曜出勤も、飲み会も、もう禁止しました。ほかに、何か」\n\n明細から、残業代の行が消えた。\n\n「前は、少しはついてたよな」と、同期が言った。\n\n後輩が、貼り紙の前で足を止めた。\n\n「これ、俺たちが頼んだんすよね」\n\n【バッドエンド：貼り紙だけの改革】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },
};
