// このファイルは自動生成です。直接編集せず、story/*.yaml を直して npm run story:build を実行してください。

interface Choice {
  text: string;
  next: string;
}

interface StoryNode {
  text: string;
  background: string;
  bgm: string;
  choices: Choice[];
}

interface StoryDataType {
  [key: string]: StoryNode;
}

export const storyData: StoryDataType = {
  "talk_to_boss_comment_break": {
    "text": "「ちょうどいいところに来た」\n\n黒田部長の「ちょうどいい」が、こちらにとって良かったことは一度もない。\n\n机には、書類の束が置いてある。厚さは10センチほど。\n\n「週明けの朝一で社長に出す。今夜中に、俺の机に置いといてくれ」\n\n「……部長が、頼まれたお仕事ですよね」\n\n「そうだよ。だから、信頼できるやつに任せるんだ」\n\n部長は上着を手に取った。もう帰るつもりらしい。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "黙って束を受け取る", "next": "receive_document_task" },
      { "text": "「残業の申請をさせてください」と言う", "next": "refuse_boss_task" }
    ]
  },

  "talk_to_boss_ignore": {
    "text": "部長は、しばらく俺の顔を見ていた。\n\n「そうか。三浦のことが、そんなに気になるか」\n\n引き出しから、書類の束を出す。端の黄ばんだ、古い仕事だった。\n\n「あいつが残していった分だ。誰もやりたがらなくてな。お前がやってくれるなら、三浦も喜ぶだろ」\n\n束の一番上に、三浦さんの字で付箋が残っている。\n\n「すみません、間に合いませんでした」\n\n「今夜中にな」と、部長は言った。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "付箋をはがさず、束を受け取る", "next": "receive_document_task" },
      { "text": "「これは、嫌がらせですか」と聞く", "next": "refuse_boss_task" }
    ]
  },

  "receive_document_task": {
    "text": "受け取った束は、見た目より重かった。\n\n一人でやれば、朝までかかる。二人なら、日付が変わる頃。\n\nフロアを見渡す。佐伯は自分の仕事に埋もれている。小野寺は、まだ伝票と向き合っている。\n\n部長が振り返った。\n\n「どうした。できないなら、そう言っていいんだぞ」\n\n言っていい、というのは嘘だ。前にそう言った人の席が、窓際で空いている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "「わかりました」と答える", "next": "accept_task_reluctantly" },
      { "text": "「できません」と答える", "next": "refuse_boss_task" }
    ]
  },

  "refuse_boss_task": {
    "text": "部長の顔から、表情が消えた。\n\n「……ふうん」\n\n部長は、それだけ言った。怒鳴られるより、ずっと怖かった。\n\n翌週から、会議の案内が届かなくなった。俺の仕事は、いつの間にか他の人の机に移っている。残ったのは、倉庫の古い書類を、一日中シュレッダーにかける仕事だった。\n\n評価面談の紙には、「協調性に欠ける」とあった。\n\n廊下で小野寺とすれ違う。何か言いかけて、部長の足音に口をつぐんだ。責める気にはなれない。俺だって、三浦さんのときにそうした。\n\n昼休み、倉庫で一人で弁当を食べながら、日付と、されたことを手帳に書いた。書いてみると、思っていたより多かった。\n\n最後の行に、時間外手当110円、と書き足す。\n\nこれは、俺の性格の問題ではない。文字になると、それが分かった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "手帳を持って、弁護士に相談する", "next": "consult_lawyer_first" },
      { "text": "一人にされないために、組合の作り方を調べる", "next": "research_union" },
      { "text": "国の窓口である、労基署に行く", "next": "labor_inspection" }
    ]
  },

  "accept_task_reluctantly": {
    "text": "「助かるよ」と、部長は俺の肩に手を置いた。\n\n「お前、いくつになった」\n\n「25です」\n\n「25か。俺がその歳の頃は、家に帰った記憶がないな。まあ、今の若いのには無理か」\n\n少し黙ってから、付け足した。\n\n「三浦には、できたんだがなあ」\n\nできなかったから、いなくなったんだろう。\n\n喉まで出かかった言葉が、熱い塊になって引っかかっている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "塊を飲み込んで、席に戻る", "next": "laugh_off_and_work" },
      { "text": "飲み込めずに、胸ぐらをつかむ", "next": "punch_boss" }
    ]
  },

  "laugh_off_and_work": {
    "text": "「はは、頑張ります」\n\n部長は満足そうにうなずいて、部屋を出ていった。\n\n机に束を置く。どん、と鈍い音がした。小野寺が顔を上げ、佐伯が画面を見たまま「それ、部長のだろ」と言った。\n\n「信頼されてるんだよ」\n\n「笑えないな」\n\n「俺もだよ」\n\n時計の針が進む音まで聞こえそうだった。\n\n助けを頼めば、誰かの夜が消える。頼まなければ、消えるのは俺の夜だけで済む。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "小野寺に、手を貸してほしいと頼む", "next": "ask_junior_for_help" },
      { "text": "佐伯に、手を貸してほしいと頼む", "next": "ask_colleague_for_help" },
      { "text": "誰にも頼まず、一人で始める", "next": "work_alone_suffer" }
    ]
  },

  "ask_junior_for_help": {
    "text": "「もちろんです」と、小野寺は俺が言い終わる前に答えた。\n\n「自分の分は？」\n\n「大丈夫です」\n\n伝票の山は、少しも減っていなかった。それを机の端に寄せて、小野寺は俺の束を半分受け取る。\n\n「相沢さんに頼まれるの、うれしいです。部長に頼まれるのと、違うんで」\n\n違わないかもしれない。やっていることは、同じだ。\n\nそう思ったのに、「ありがとう」としか言えなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "このまま二人で仕上げる", "next": "work_with_junior" },
      { "text": "佐伯にも声をかける", "next": "ask_colleague_for_help" },
      { "text": "「やっぱり帰れ」と、束を取り返す", "next": "work_alone_suffer" }
    ]
  },

  "ask_colleague_for_help": {
    "text": "佐伯は天井を見上げて、長い息を吐いた。\n\n「終電までな」\n\nそれだけ言って、束を三つに分けた。三つ目を、小野寺が当たり前のように持っていく。\n\nしばらく、紙をめくる音だけが続いた。\n\n途中で佐伯の携帯が震えた。画面を見て、伏せる。もう一度震えて、また伏せる。\n\n「出なくていいのか」\n\n「いいよ。いつものことだから」\n\nよくなさそうな声だった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "佐伯を先に帰し、小野寺と仕上げる", "next": "work_with_junior" },
      { "text": "二人とも帰して、残りを引き受ける", "next": "work_alone_suffer" }
    ]
  },

  "work_with_junior": {
    "text": "束がなくなったのは、日付が変わったあとだった。\n\n帰ったはずの黒田部長が、赤い顔で戻ってきた。酒の匂いがする。\n\n「まだいたのか。偉いなあ」\n\n資料をぱらぱらとめくり、うなずいて、俺と小野寺の背中を押した。\n\n「よし、飲みに行くぞ。頑張ったやつには、奢ってやらないとな」\n\n小野寺の目の下には、濃い影があった。\n\n「はい」と、小野寺が先に答えた。断るという選択肢を、最初から持っていない声だった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "小野寺を一人にはできない。付いていく", "next": "attend_drinking_with_boss" },
      { "text": "「30分だけなら」と条件をつける", "next": "thirty_minutes_condition" }
    ]
  },

  "attend_drinking_with_boss": {
    "text": "「俺が若い頃はな」が、三回目に入った。\n\n部長の声は大きく、時々、妙に寂しそうになる。\n\n「この会社は俺が支えてきたんだ。誰も分かってない。社長も、三浦も」\n\nグラスを置く手が、少し震えていた。\n\nそれから急に、小野寺のほうを向いた。\n\n「お前は、何が楽しくて生きてるんだ？」\n\n小野寺は笑っていた。笑ったまま、テーブルの下で、自分の手の甲を強くつねっていた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "朝まで黙って、やり過ごす", "next": "listen_silently_to_lecture" },
      { "text": "小野寺の腕を取り、店を出る", "next": "refuse_boss_task" },
      { "text": "小野寺に向く言葉を、全部自分で引き受ける", "next": "mental_breakdown" }
    ]
  },

  "listen_silently_to_lecture": {
    "text": "店を出ると、空が白くなり始めていた。始発まで、小野寺と歩いた。\n\n「今日は、ありがとうございました」\n\n「礼を言われることなんて、してない」\n\n「でも、一緒にいてくれたので」\n\n信号が青になっても、小野寺は渡らなかった。\n\n「相沢さん。みんな、こうなんですか。働くって」\n\n聞いたことのない、細い声だった。\n\n3年前、俺も誰かに同じことを聞いた。たしか、三浦さんだった。あの人は困ったように笑って、「そうだよ」と言った。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「違う。一緒に、ここを出よう」", "next": "job_hunt_together" },
      { "text": "「そうだよ」と、困ったように笑う", "next": "told_junior_to_endure" },
      { "text": "答えられず、週明けも黙って働く", "next": "health_breakdown" }
    ]
  },

  "work_alone_suffer": {
    "text": "全員が帰ったフロアで、一枚ずつめくっていく。\n\n1時。3時。数字がにじんで、何度も同じ行を数えた。\n\n朝の光が、窓際の席の湯呑みに差していた。三浦さんも、こういう朝を見ていたのだろうか。\n\n週明け、黒田部長の机に資料を置いた。\n\n「ああ、これな。社長の都合で、来月に延びたから」\n\n部長は表紙も見ずに、引き出しへ入れた。\n\n「そうですか」と答えた。怒りも、悔しさも、わいてこなかった。\n\nその日から、何を食べても味がしない。それでも、仕事は前より速くなった。\n\n頼めばよかったのかもしれない。でも、誰の夜も減らしたくなかった。それだけだった。\n\n【バッドエンド：誰にも頼まなかった夜】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "thirty_minutes_condition": {
    "text": "「30分？」部長は笑った。「お前、俺と取引するのか」\n\nそれから、俺を見るのをやめた。\n\n「もういい。小野寺、行くぞ」\n\n「はい」\n\n小野寺は一度だけ振り返った。助けを求める顔ではなかった。先輩は帰ってくださいね、という顔だった。\n\n俺は、帰った。家に着いて、ベッドに倒れて、ひさしぶりに6時間眠った。\n\n週明け、小野寺の席は空いていた。\n\n「診断書が出たそうだ」と佐伯が言った。あの夜、朝まで何があったのか、誰も知らない。\n\n知っていたのは、俺だけだ。何が起きるか、分かっていて帰ったのだ。\n\n【バッドエンド：6時間眠れた夜】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "mental_breakdown": {
    "text": "月曜の朝、会社のある駅で、降りられなかった。\n\n扉が開いて、閉まった。体が動かなかった。終点まで行って、折り返して、また降りられなかった。\n\n三往復目に、駅員が声をかけてくれた。\n\n「うつ病です」と医師が言った。「よく、ここまで来られましたね」\n\nその言葉で、初めて泣いた。\n\n会社に診断書を送ると、堂島部長から丁寧な手紙が届いた。業務との関係は、確認できなかったという。\n\n労災の申請は、手帳もメモも残していなかったせいで、長くかかりそうだった。\n\n窓から、電車の音が聞こえる。今日も乗れない。\n\nそれでも今朝は、カーテンを開けられた。\n\n【バッドエンド：降りられない駅】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "start": {
    "text": "ここは片田舎のとある会社。定時は17時。その時刻に帰る人を、俺は見たことがない。\n\n給料日の夕方、黒田部長が明細を配って歩く。封を切って、数字を上から目で追った。\n\n時間外手当、110円。\n\n先月の残業は、数えるのをやめた時点で80時間を超えていた。\n\n「印刷ミスじゃないぞ」と、隣の席で佐伯が言った。同期で、いつもは軽口ばかりのやつだ。「俺も110円。おそろいだな」\n\n斜め前で、今年入った小野寺が、明細を二度見てから、そっと封に戻した。\n\n窓際の席は、去年の秋から空いている。三浦さんが倒れて、そのまま辞めた席だ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "机の下で、求人サイトを開く", "next": "consider_job_change" },
      { "text": "明細を引き出しにしまい、仕事に戻る", "next": "procrastinate" },
      { "text": "組合でもあれば、と佐伯に話してみる", "next": "union_route" }
    ]
  },

  "consider_job_change": {
    "text": "入社して3年目。転職には早すぎる気もするし、もう遅い気もする。\n\n求人の一覧を親指で送っていると、手元に影が落ちた。\n\n「へえ。転職か」\n\n黒田部長が、煙草の匂いをさせて立っていた。怒ってはいない。むしろ穏やかな声だった。\n\n「お前のために言うけどな。ここで続かないやつは、どこへ行っても続かない。三浦もそうだったろ」\n\n窓際の空いた席に目がいく。三浦さんの湯呑みだけが、まだ机に残っている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "画面を伏せて、笑ってごまかす", "next": "awkward_smile" },
      { "text": "「三浦さんは、続けすぎたんだと思います」と返す", "next": "sarcastic_reply" },
      { "text": "握った拳を、振り上げる", "next": "punch_boss" }
    ]
  },

  "awkward_smile": {
    "text": "「すみません。何でもないです」\n\n自分でも驚くほど、なめらかに口が動いた。\n\n「だよな」部長は俺の肩を二度叩いた。「期待してるんだぞ。ちゃんとやれよ」\n\n足音が喫煙所のほうへ遠ざかっていく。今日、何度目だろう。\n\n叩かれた肩が、しばらく重かった。言い返さなかったことに、少しほっとしている自分がいた。それがいちばん嫌だった。\n\n17時まで、あと10分。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "今日だけは、定時で帰る", "next": "leave_on_time" },
      { "text": "残りの仕事を片づける", "next": "eat_overtime_bread" },
      { "text": "給湯室に佐伯を呼び出す", "next": "complain_to_colleague" }
    ]
  },

  "sarcastic_reply": {
    "text": "言ってから、部屋が静かになったことに気づいた。\n\nキーボードの音が止まっている。誰もこちらを見ない。見ていないふりをしている。\n\n「……今、何て言った」\n\n部長の声は、さっきより低く、さっきより丁寧だった。\n\n三浦さんの名前は、この部屋では誰も口にしない。決まりがあるわけではない。ただ、みんなそうしている。\n\n心臓の音が、耳のすぐ裏で鳴っていた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "「冗談です」と頭を下げる", "next": "awkward_smile" },
      { "text": "目をそらさずに、次の言葉を待つ", "next": "talk_to_boss_ignore" },
      { "text": "鞄をつかんで、部屋を出る", "next": "run_away_quickly" }
    ]
  },

  "run_away_quickly": {
    "text": "背中で名前を呼ばれた。振り返らなかった。\n\n駅のホームで、手が震えていることに気づいた。怒りなのか怖さなのか、自分でも分からない。\n\n翌朝、人事部の堂島部長に呼ばれた。机の上に、紙が一枚置いてある。\n\n「職場放棄ですね。来月から基本給を下げます。ここに署名を」\n\n「……理由を、聞いてもらえませんか」\n\n「理由なら、いま申し上げました」\n\n差し出されたペンは、よく書けそうな、いいペンだった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "署名せず、紙の写しをもらって専門家を探す", "next": "consult_lawyer_first" },
      { "text": "署名して、次の仕事を探し始める", "next": "job_hunt_start" },
      { "text": "署名して、明日もいつもどおり出社する", "next": "mental_breakdown" }
    ]
  },

  "leave_on_time": {
    "text": "17時ちょうどに、パソコンの画面が暗くなった。\n\nそこに映った自分の顔は、思っていたより老けて見えた。\n\n立ち上がる。椅子の音が、やけに大きく響いた。誰も「お疲れ」と言わない。\n\n斜め前の席で、小野寺が顔を上げた。机には、部長に頼まれた伝票が積まれている。\n\n目が合うと、小野寺は小さく笑って言った。「お疲れ様です。僕は、大丈夫です」\n\n何も聞いていないのに。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「お先に」と言って、帰る", "next": "leave_confidently" },
      { "text": "鞄を置いて、伝票を半分もらう", "next": "eat_overtime_bread" }
    ]
  },

  "leave_confidently": {
    "text": "外は、まだ明るかった。\n\n商店街の惣菜屋が開いている。自転車の子どもたちが横を抜けていく。平日のこの時間に、町がこんなふうに動いていることを忘れていた。\n\n母から着信があった。「珍しいね、この時間に出るの。仕事は順調？」\n\n「うん。順調」\n\n電話を切ってから、しばらくベンチに座っていた。鞄の中には、110円の明細が入っている。\n\nこれは普通じゃない。明るい空の下だと、はっきりそう思えた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "明細を持って、労働基準監督署へ行く", "next": "labor_inspection" },
      { "text": "ベンチで、履歴書を書き始める", "next": "job_hunt_start" },
      { "text": "小野寺の顔が浮かび、会社へ引き返す", "next": "eat_overtime_bread" }
    ]
  },

  "eat_overtime_bread": {
    "text": "夕飯は、コンビニのパンだった。袋を開ける音が、静かなフロアに響く。\n\n22時。窓に、蛍光灯と自分たちの姿が映っている。\n\n佐伯は頬杖をついたまま、同じ行を何度も打ち直していた。小野寺は伝票の束に、几帳面に付箋を貼っている。\n\n誰も帰ろうと言わない。言えば、残る人の分が増えるからだ。\n\nお互いを思いやっているせいで、誰も帰れない。よくできた仕組みだと思った。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "終電を逃すまで、付き合う", "next": "taxi_home" },
      { "text": "自販機の前で、佐伯と話す", "next": "complain_to_colleague" },
      { "text": "部長に手招きされ、席を立つ", "next": "talk_to_boss_comment_break" }
    ]
  },

  "taxi_home": {
    "text": "タクシー代は自腹だった。残業代の、何十倍もかかる。\n\n「遅くまで大変ですね」運転手が、鏡ごしに言った。「前にもよく、同じ会社の方を乗せましたよ。いつも後ろで眠ってしまう方でね。最近、お見かけしないけど」\n\n「……どんな人でしたか」\n\n「娘さんにもらった湯呑みを、会社で使ってるって。その話のときだけ、楽しそうでしたよ」\n\n三浦さんだ。\n\n街の灯りが、窓の外を流れていく。この席に、あの人も座っていた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "今夜のうちに、転職サイトに登録する", "next": "job_hunt_start" },
      { "text": "会社と話し合う方法を、調べてみる", "next": "research_union" },
      { "text": "考えるのをやめて、目を閉じる", "next": "procrastinate" }
    ]
  },

  "complain_to_colleague": {
    "text": "「部長、また三浦さんの名前出してさ」\n\n「あの人、自分に都合のいいときだけ思い出すよな」佐伯は缶コーヒーを開けずに、手の中で転がしていた。\n\n「お前は辞めないのか」と聞くと、少し間があった。\n\n「辞めたいよ。毎朝思ってる」\n\nいつもの軽口が、続かなかった。\n\nこいつも限界なのだと、初めて分かった。3年も隣に座っていて。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「一緒に、次を探さないか」と誘う", "next": "joint_job_hunting" },
      { "text": "「二人で、会社に言えないかな」と持ちかける", "next": "research_union" },
      { "text": "何も言わず、一人で動くことに決める", "next": "job_hunt_start" }
    ]
  },

  "joint_job_hunting": {
    "text": "翌日の昼、佐伯は弁当のふたを閉めたまま言った。\n\n「昨日の話だけどさ。俺、今は動けないわ」\n\n「なんで」\n\n「来月、子どもが生まれる」\n\n会社の誰にも言っていないらしい。言えば、都合のいい理由にされる。残業を断る理由にも、辞めさせる理由にも。\n\n「だから、お前は先に行けよ。俺が残ってれば、お前の仕事くらい何とかする」\n\nそう言って笑う顔を、まっすぐ見られなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "佐伯の言葉に甘えて、転職活動を始める", "next": "job_hunt_start" },
      { "text": "佐伯を置いては行けない。もう少し待つ", "next": "procrastinate" },
      { "text": "残る人のために、この会社を変える道を探す", "next": "research_union" }
    ]
  },

  "procrastinate": {
    "text": "今月が終わったら考えよう。そう決めると、少し楽になった。\n\n次の月も、同じことを思った。\n\n半年が過ぎた。引き出しには、開けていない給与明細が6枚たまっている。開けなくても、中身は知っている。\n\n部長に「おい」と呼ばれるだけで、胃が縮むようになった。小野寺は、前より少しやせた。\n\n慣れたのだと思っていた。\n\nたぶん、感じないようにしていただけだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "波風を立てず、このまま働き続ける", "next": "accept_overtime_daily" },
      { "text": "明細を6枚とも開けて、転職サイトに登録する", "next": "job_hunt_start" },
      { "text": "佐伯と小野寺に、声をかけてみる", "next": "research_union" }
    ]
  },

  "accept_overtime_daily": {
    "text": "働き続けることにした。そう決めた人間は、会社では重宝される。\n\n「お前は使えるようになったな」と、部長が言った。うれしいと感じた自分が、少し怖かった。\n\n帰りは毎晩23時。休みの日は、夕方まで起き上がれない。\n\n健康診断の結果が届いた。赤い字で「要精密検査」とある。受診には平日の休みが要る。\n\n封筒を、給与明細と同じ引き出しに入れた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "今の山を越えたら、病院に行く", "next": "health_breakdown" },
      { "text": "ここを離れる準備を始める", "next": "job_hunt_start" },
      { "text": "明細と検査結果を持って、労基署へ行く", "next": "labor_inspection" }
    ]
  },

  "health_breakdown": {
    "text": "気がつくと、白い天井が見えた。\n\n点滴の管をたどっていくと、自分の腕につながっていた。会社の廊下で倒れたのだと、看護師が教えてくれた。\n\n「しばらく、仕事のことは忘れてください」\n\n枕元で携帯が鳴った。黒田部長だった。\n\n「大変だったな。で、あの資料はどこにある？」\n\n場所を答えた。答えてしまった。「助かった」と言って、電話は切れた。\n\n休職は認められず、ひと月後に退職した。荷物は段ボール箱ひとつで届いた。中身は、使いかけの手帳と、110円の明細だった。\n\n俺の席は、もう誰かが使っているという。\n\n【バッドエンド：倒れても、会社は回る】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "punch_boss": {
    "text": "部長の言葉は、まだ続いていた。\n\n「三浦は弱かったんだよ。お前も――」\n\nそこで音が消えた。\n\n気づいたときには、部長が床に手をついていて、俺の右手が痛んでいた。\n\nすっとした。ほんの、2秒くらい。\n\n誰かが悲鳴を上げ、佐伯が後ろから俺を抱えた。床の部長は、口元を押さえて、少し笑っているように見えた。\n\n被害届が出され、俺は懲戒解雇になった。三浦さんのことも、110円の明細のことも、もう誰も話さない。みんなが話すのは、俺が殴ったということだけだ。\n\n正しかったはずの怒りが、いちばん正しくない形で残った。\n\n【バッドエンド：衝動的暴行で人生破綻】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "job_hunt_start": {
    "text": "職務経歴書の画面を開いて、手が止まった。\n\n「成果」の欄に、書けることが見つからない。毎日あれだけ働いているのに、何をしたのかと聞かれると答えられない。\n\nもうひとつ問題があった。面接はどこも、平日の昼間だ。\n\n転職は、時間のある人のためにできている。いちばん逃げたい人間が、いちばん逃げにくい。\n\nそれでも、登録のボタンを押した。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "有給休暇を申請する", "next": "paid_leave_request" },
      { "text": "誰にも言わず、深夜に書類を書く", "next": "job_hunt_in_secret" },
      { "text": "転職エージェントに頼る", "next": "agent_meeting" }
    ]
  },

  "paid_leave_request": {
    "text": "申請書を見て、黒田部長は長いこと黙っていた。\n\n「理由は」\n\n「私用です」\n\n「私用、ね」ペンの先が、理由の欄をこつこつと叩く。「みんな休んでない。小野寺だって一日も休んでない。お前が休んだ分は、誰がやるんだろうな」\n\n離れた席で、小野寺の肩が小さく動いた。\n\n「三浦も最初は、私用だったよ」\n\n申請書は、まだ部長の手の中にある。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "「それでも、休みます」と言って席に戻る", "next": "first_interview" },
      { "text": "申請書を返してもらう", "next": "job_hunt_in_secret" },
      { "text": "面接に行くのだと、正直に話す", "next": "boss_finds_out" }
    ]
  },

  "job_hunt_in_secret": {
    "text": "帰宅してから書類を書き、3時に送信して、6時半に起きる。\n\n届くのは「慎重に選考を重ねた結果」で始まるメールばかりだった。18通目で、数えるのをやめた。\n\nある朝、駅のトイレで、誰かが吐いている音がした。\n\n出てきたのは小野寺だった。口元をぬぐい、俺に気づくと、いつもの顔になる。\n\n「あ、おはようございます。大丈夫です。朝だけなんで」\n\n朝だけ。ということは、毎朝なのか。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "会社へ向かう足を止めて、小野寺の話を聞く", "next": "junior_confession" },
      { "text": "今は自分のことに集中し、本命の一社に絞る", "next": "first_interview" },
      { "text": "眠る時間を削って、応募の数を増やす", "next": "job_search_burnout" }
    ]
  },

  "agent_meeting": {
    "text": "エージェントの担当者は、よく笑う人だった。\n\n「相沢さんなら、来週にも決まりますよ」\n\n画面に出た求人は、今より月給が6万円高い。小さな字で、固定残業代80時間分を含む、とある。\n\n「皆さん、ここは気にされないです」\n\n来週。その言葉が、頭の中で何度も鳴った。来週には、あの部屋に行かなくてよくなる。\n\n「早い者勝ちなので、今日お返事をいただけると」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "その会社に応募してもらう", "next": "quick_offer" },
      { "text": "譲れない条件を紙に書き、別の会社を探す", "next": "first_interview" }
    ]
  },

  "first_interview": {
    "text": "面接の部屋は静かで、窓が大きかった。\n\n向かいに座った二人は、書類を丁寧に読んでから顔を上げた。\n\n「今の会社を辞めたい理由を、教えてください」\n\n用意してきた答えがある。成長できる環境で、新しいことに挑戦したい。何度も練習した。\n\nけれど鞄の中には、110円の明細が入っている。本当の理由は、そっちだ。\n\n前の会社を悪く言うと落とされる。どの記事にも、そう書いてあった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "練習したとおりに答える", "next": "quick_offer" },
      { "text": "鞄から、明細を取り出す", "next": "interview_honest" }
    ]
  },

  "quick_offer": {
    "text": "内定の電話は、驚くほど早く来た。\n\n「ぜひ来週から。書類はあとで構いませんので」\n\nやっと終わる。膝から力が抜けた。\n\nそれなのに、引っかかる。労働時間を尋ねると、担当者は笑った。「うちは家族みたいな会社なんで、細かいことは入ってから」\n\nその夜、会社の前を通ってみた。22時を過ぎて、窓には全部、明かりがついていた。\n\n見なかったことにもできる。疲れているから、見間違えたのだと。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "ここより悪い場所はないはずだと、承諾する", "next": "another_black_company" },
      { "text": "働く条件を、書面で出してほしいと頼む", "next": "offer_withdrawn" }
    ]
  },

  "offer_withdrawn": {
    "text": "「そこまで細かい方だと、うちには合わないかもしれませんね」\n\n内定は、その日のうちになくなった。\n\nまた最初からだ。会社を休む言い訳も、もう残っていない。黒田部長の声が頭の中で言う。どこへ行っても続かない。\n\n帰りの電車で、窓に映った自分を見た。\n\n危ない会社を断れたのだ。そう思おうとした。思えるまで、3駅かかった。\n\n鞄の中には、もう一社、面接の案内が残っている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "次の面接では、本当のことを話す", "next": "interview_honest" },
      { "text": "案内のメールを、消す", "next": "job_search_burnout" }
    ]
  },

  "interview_honest": {
    "text": "「これが、今の会社の残業代です」\n\n明細を机に置いた。声が震えて、最後のほうは言葉にならなかった。\n\n面接官の一人が、長いこと数字を見ていた。\n\n「うちも、立派な会社ではないんです」と、その人は言った。「5年前に、一人倒れました。それから変えました。全部ではないけれど」\n\n見せてくれたのは、去年の残業時間の一覧だった。いい数字ばかりではなかった。隠していないことだけが分かった。\n\n3日後、内定の通知と、働く条件の書かれた書面が届いた。給料は、今とほとんど変わらない。\n\nちょうど母から「仕事は順調？」とメッセージが来た。いつものように「順調」と、嘘を返した。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "受けると返事をして、退職届を書く", "next": "resignation_day" },
      { "text": "佐伯と小野寺の顔が浮かび、返事を待ってもらう", "next": "offer_hesitation" }
    ]
  },

  "offer_hesitation": {
    "text": "返事の期限は、1週間。\n\n3日目の夕方、黒田部長に会議室へ呼ばれた。どこかで聞きつけたらしい。\n\n「来月から、お前を主任にする」\n\n初めて聞く、やわらかい声だった。\n\n「手当も付ける。お前が上に立てば、小野寺の仕事を減らしてやれるだろ。俺だって、好きで厳しくしてるんじゃない。……上に言われるんだよ、俺も」\n\n最後のひと言だけは、本当のことに聞こえた。\n\nここに残れば、二人を守れるのかもしれない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "主任になって、中から守る", "next": "promised_raise" },
      { "text": "「お世話になりました」と、退職届を書く", "next": "resignation_day" }
    ]
  },

  "boss_finds_out": {
    "text": "「面接」と、部長はくり返した。\n\n「この業界は狭いぞ。俺が電話を一本かければ、お前の話はどこにでも届く」\n\n声は静かで、フロア中に聞こえていた。\n\n「お前のために言ってるんだ。今なら、聞かなかったことにしてやる」\n\n誰も顔を上げない。佐伯だけが、机の下で携帯をこちらに向けていた。画面の赤い丸が光っている。\n\n録音している。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "「すみませんでした」と謝り、目立たないように続ける", "next": "job_search_burnout" },
      { "text": "「面接には行きます」と告げる", "next": "first_interview" },
      { "text": "佐伯の録音を持って、弁護士を探す", "next": "consult_lawyer_first" }
    ]
  },

  "junior_confession": {
    "text": "駅の外のベンチに、並んで座った。始業まで、あと20分。\n\n「入ってすぐの頃、相沢さんが言ってくれたじゃないですか。最初はみんなきついけど、慣れるって」\n\n覚えていなかった。\n\n「だから、慣れないのは、僕が弱いからだと思ってました」\n\n小野寺は笑おうとして、やめた。\n\n「相沢さんは、慣れましたか」\n\n電車が着いて、人の波が改札から流れてくる。返事を待っている横顔は、去年の三浦さんに少し似ていた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「慣れてない。一緒に、ここを出よう」", "next": "job_hunt_together" },
      { "text": "「俺も同じだ。もう少しだけ頑張ろう」", "next": "told_junior_to_endure" }
    ]
  },

  "job_hunt_together": {
    "text": "週に一度、駅裏のファミレスで、小野寺と履歴書を見せ合うようになった。\n\n「長所、忍耐力って書いたんですけど」\n\n「やめとけ。ろくなことに使われない」\n\n小野寺が声を出して笑うのを、初めて聞いた。\n\nひと月後、小野寺に面接の知らせが来た。その日の朝、黒田部長が全員に言う。「今日の納品、二人残れ」\n\n小野寺が、机の下で面接の案内を折りたたむのが見えた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「俺が二人分やります」と手を挙げる", "next": "covered_for_junior" },
      { "text": "「二人とも、面接があります」と言う", "next": "boss_finds_out" }
    ]
  },

  "covered_for_junior": {
    "text": "小野寺を送り出し、朝まで二人分の仕事をした。\n\n始発の頃、メッセージが届いた。\n\n「だめでした。でも今朝、吐きませんでした。次は僕が代わります」\n\n画面を何度も読み返した。\n\nその日の午後は、俺の面接だ。もう30時間眠っていない。目の奥が熱く、床が少し傾いて見える。\n\n部長が俺の机に、新しい束を置いた。「お前、昨日できたんだから、今日もできるよな」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "束をそのままにして、面接へ向かう", "next": "interview_honest" },
      { "text": "これだけ終わらせてから、と椅子に座り直す", "next": "health_breakdown" }
    ]
  },

  "resignation_day": {
    "text": "「受け取れないな」\n\n黒田部長は、退職届に触ろうともしなかった。\n\n「お前が抜けたら、佐伯と小野寺が死ぬぞ。それでも行くのか」\n\nずるい言い方だと思った。ずるいのに、足が動かない。\n\n期間の定めがない雇用なら、申し入れから2週間で辞められる。民法にそう書いてある。何度も読んで、覚えた。\n\n部長の目が、一瞬だけ窓際の席へ動いた。\n\n「……三浦も、そうやって置いていったんだ」\n\n怒鳴り声ではなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "退職届を机に置き、小野寺の席へ向かう", "next": "parting_and_cry_then_jobhunt" },
      { "text": "退職届を机に置き、誰の顔も見ずに帰る", "next": "left_junior_behind" },
      { "text": "「後任が決まるまでなら」と答える", "next": "resignation_dragged" }
    ]
  },

  "parting_and_cry_then_jobhunt": {
    "text": "小野寺の席の横に、しゃがんだ。みんなが見ていた。\n\n「先に行く。連絡先はここに書いた。朝がだめな日は、会社じゃなくて俺に電話しろ」\n\n小野寺は「大丈夫です」と言いかけて、口を閉じた。それから、小さくうなずいた。\n\n佐伯が椅子を回して、「早く行け」と手を振った。\n\n会社を出て、角を曲がったところで、涙が止まらなくなった。悲しいのか、ほっとしたのか、分からなかった。\n\n新しい会社は、天国ではない。忙しい日もあるし、合わない人もいる。ただ、残業をすれば、した分だけ明細に載る。\n\n春になって、小野寺も会社を辞めた。次の仕事が始まるまでの休みに、二人で海へ行った。\n\n「朝って、こんなに静かなんですね」\n\n波の音を聞きながら、母に電話をかけた。\n\n仕事は、順調。\n\n初めて、嘘をつかずに言えた。\n\n【グッドエンド：転職成功で新たな人生へ】",
    "background": "/images/bg/beach.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": []
  },

  "job_search_burnout": {
    "text": "応募した会社の数は、もう覚えていない。\n\n最後に届いた不採用のメールを読んで、何も感じなかった。悲しくも、悔しくもない。便利になったものだと思った。\n\n転職サイトから、毎朝メールが届く。「あなたにぴったりの求人があります」\n\n配信を止めるボタンを押した。携帯が静かになった。\n\n「お、最近いい顔してるな」と黒田部長が言った。「腹、くくったか」\n\n「はい」と答えた。\n\n誰かに負けたわけではない。ただ、自分をかばう力が残っていなかった。\n\n次の給料日、明細を開けずに引き出しへ入れた。もう、おかしいとは思わなかった。\n\n【バッドエンド：もう、おかしいと思わない】",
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
    "text": "主任の手当は、月に5千円だった。代わりに、時間外手当の欄が明細から消えた。110円さえ、なくなった。\n\n「管理する側だからな」と部長は言った。\n\n最初の仕事は、小野寺に残業を頼むことだった。\n\n「悪いけど、今日も残れるか」\n\n「大丈夫です」\n\n守るために残ったはずの場所で、俺は毎晩それを言わせている。自分の声が、だんだん部長に似てくる。\n\nある朝、小野寺の席は空いていた。堂島部長が、書類を一枚持ってきた。\n\n「先月の、彼の勤務時間です。ここに、主任の印を」\n\n実際より、80時間少ない数字が並んでいた。\n\n【バッドエンド：守るために残った席で】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "resignation_dragged": {
    "text": "後任は、ひと月たっても決まらなかった。\n\n「募集はかけてる」と部長は言う。求人を探してみたが、うちの会社の名前はどこにもなかった。\n\n入社の日を、一度延ばしてもらった。二度目を頼んだとき、電話の向こうの人は、しばらく黙ってから言った。\n\n「お待ちしたかったのですが」\n\n責める声ではなかった。それがこたえた。\n\n引き出しの中で、退職届の角が丸くなっていく。日付のところだけ、三度書き直した跡がある。\n\nいい人だと思われたかった。それだけのことに、出口をひとつ使ってしまった。\n\n【バッドエンド：日付を書き直した退職届】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "left_junior_behind": {
    "text": "振り返らずに帰った。正しい判断だったと、今でも思う。\n\n新しい会社では、定時に帰れる。夕方の町を歩き、自分で飯を作る。よく眠れるようになった。\n\n佐伯から電話が来たのは、3か月後だった。\n\n「小野寺、倒れた」\n\n命に別状はない。もう会社には戻らないらしい。\n\n「あいつさ、お前が辞めた日、聞いてきたんだ。僕、何かしましたかって」\n\n電話を切ったあと、台所で、鍋が吹きこぼれていた。\n\nひと言でよかった。出口はここだと、指さすだけでよかった。\n\n俺は逃げ切った。それは嘘ではない。\n\n【バッドエンド：逃げ切った、ひとりで】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "told_junior_to_endure": {
    "text": "「ですよね」と、小野寺は言った。「頑張ります」\n\nほっとしたような顔だった。だから俺も、ほっとした。励ませたのだと思った。\n\nそれから小野寺は、本当に頑張った。誰よりも早く来て、誰よりも遅く帰った。「大丈夫です」の返事が、日ごとに早くなった。\n\nふた月後の朝、小野寺は来なかった。次の日も、その次の日も。\n\n机の上に、几帳面に付箋を貼ったノートが残っていた。最初のページにあったのは、入社したばかりの小野寺に、俺がかけた言葉だった。\n\n「最初はみんなきつい。慣れる。――相沢さん」\n\n窓際のほかに、空いた席がもうひとつ増えた。\n\n【バッドエンド：「頑張ろう」の行き先】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "consult_lawyer_first": {
    "text": "弁護士に頼む。言葉にすると、急に大ごとに思えた。\n\n検索すると、事務所の名前がいくつも並んだ。初回無料。即日解決。どこも頼もしく見えて、どこも同じに見える。\n\n費用の欄で指が止まる。110円の残業代で暮らしている人間に、払える額なのだろうか。\n\n迷っている間にも、毎日は続く。早く誰かに預けて、楽になりたかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "時間をかけて、労働問題に詳しい弁護士を探す", "next": "research_lawyers" },
      { "text": "今の自分に払える、いちばん安い事務所にする", "next": "incompetent_lawyer" },
      { "text": "知り合いが薦めてくれた弁護士に、すぐ会う", "next": "lawyer_initial_consultation_bad" }
    ]
  },

  "research_lawyers": {
    "text": "労働問題専門の弁護士事務所を慎重にリサーチした。\n\nネットで口コミサイト、実績、料金体系を片っ端からチェック。労働審判の経験、残業代請求の成功率、相談者の評価...。\n\n「この『みらい法律事務所』、ブラック企業案件の実績が200件以上もある」\n\n着手金は高めだが、専門性があるほうが確実だ。\n\n「失敗したくない。ここに賭けよう」\n\n初回無料相談を予約した。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "実績重視で初回相談に行く", "next": "lawyer_initial_consultation" },
      { "text": "やはり費用が惜しくなり、安い事務所に乗り換える", "next": "incompetent_lawyer" }
    ]
  },

  "lawyer_initial_consultation": {
    "text": "弁護士事務所を訪れた。落ち着いた雰囲気のオフィス。弁護士は40代くらいの女性だ。\n\n弁護士「残業代110円？これは極めて悪質な労働基準法違反ですね」\n\n「証拠はどのくらい必要でしょうか？」\n\n弁護士「給与明細、勤務記録、パワハラの録音、メールでの指示...多ければ多いほど交渉が有利になります」\n\n持参した給与明細を見せると、弁護士の表情が厳しくなった。\n\n「これは...酷いですね。全力でサポートします」\n\n心強い。どのくらい詳しく説明しようか？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "詳細に状況を説明し証拠も見せる", "next": "evidence_collection_phase" },
      { "text": "曖昧な説明だけにする", "next": "lawyer_refuses_case" },
      { "text": "感情的に訴える", "next": "lawyer_initial_consultation_bad" }
    ]
  },

  "evidence_collection_phase": {
    "text": "弁護士「まずは徹底的に証拠を集めましょう。これが勝負の鍵です」\n\n「どのくらい時間をかけるべきですか？」\n\n弁護士「1ヶ月かけて完璧に集めるか、2週間で基本的な証拠だけ集めるか...選択肢はあります」\n\n「ただし、証拠が充実しているほど、会社側も強気に出られません。交渉が圧倒的に有利になります」\n\n給与明細、タイムカード、パワハラの録音、深夜残業のメール記録...。\n\n「どこまで準備するべきか...」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "1ヶ月かけて徹底的に証拠収集", "next": "lawyer_strategy_meeting" },
      { "text": "2週間で基本的な証拠のみ", "next": "lawyer_strategy_meeting_rushed" },
      { "text": "すぐに交渉開始してほしい", "next": "quick_low_settlement" }
    ]
  },

  "lawyer_strategy_meeting": {
    "text": "1ヶ月後、十分な証拠を集めて再び弁護士事務所へ。\n\n弁護士「素晴らしい。これだけあれば、かなり有利に交渉できます」\n\n「戦略はどうしますか？」\n\n弁護士「強気で全額請求するか、現実的な金額で早期和解するか...」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士の戦略に完全に従う", "next": "lawyer_individual_negotiation" },
      { "text": "自分の意見を強く主張する", "next": "client_lawyer_conflict" },
      { "text": "弁護士にすべてを任せて交渉に進む", "next": "lawyer_individual_negotiation" }
    ]
  },

  "lawyer_strategy_meeting_rushed": {
    "text": "2週間で集めた証拠を弁護士に見せた。\n\n弁護士「...まあ、これでも交渉はできます。ただ、もう少し証拠があれば...」\n\n「でも、これで進めますか？」\n\n弁護士「はい、できる範囲でやりましょう」\n\n少し不安だが、どうする。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "この条件のまま交渉を開始する", "next": "lawyer_individual_negotiation" },
      { "text": "やはり不安なので、追加で証拠を集め直す", "next": "gather_more_evidence" }
    ]
  },

  "lawyer_group_negotiation": {
    "text": "弁護士に団体交渉を依頼することにした。\n\n弁護士「同期の方にも協力してもらえますか？」\n「はい、二人で一緒に交渉してもらいたいです」\n\n弁護士「では労働組合を結成して、団体交渉権を得るという形式で行いましょう」\n\n数週間後、弁護士が会社と団体交渉を開始。会社側の代理人も弁護士を雇った。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "強気で全面的な改善を要求", "next": "lawyer_demanding_negotiation" },
      { "text": "段階的改善案を提示", "next": "lawyer_gradual_plan" },
      { "text": "会社の最初の提案を聞く", "next": "lawyer_listen_first" }
    ]
  },

  "lawyer_individual_negotiation": {
    "text": "弁護士「会社に内容証明郵便で、未払い残業代全額の請求書を送りました」\n\n数日後、会社から連絡がきた。\n\n会社「証拠不十分です。こんな金額は払えません」\n\nどう対応する？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "追加証拠を冷静に提示", "next": "company_initial_response" },
      { "text": "感情的に反論する", "next": "lawyer_negotiation_breakdown" },
      { "text": "引き下がって妥協する", "next": "quick_low_settlement" }
    ]
  },

  "company_initial_response": {
    "text": "弁護士を交えた正式な交渉が始まった。\n\n給与明細、タイムカード、パワハラの録音——証拠は揃っている。会社側も、支払い自体は避けられないと悟ったようだ。\n\nだが会社は、少しでも支払額を抑えようと駆け引きを仕掛けてくる。\n\n会社側弁護士「まずはこのあたりの金額で和解しませんか？」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "ひるまず粘り強く交渉を続ける", "next": "labor_tribunal" },
      { "text": "提示された額で早期に和解してしまう", "next": "quick_low_settlement" }
    ]
  },

  "labor_tribunal": {
    "text": "会社が和解額を渋り、交渉は平行線をたどった。\n\n弁護士「ここは労働審判を申し立てましょう。裁判所を通せば、会社も本気で向き合わざるを得ません」\n\n「お願いします」\n\n数週間後、労働審判の第一回期日。調停委員を前に、双方の主張がぶつかる。\n\n会社側「現実的な金額での解決を望みます」\n弁護士「こちらは証拠に基づいた正当な請求をしているだけです」\n\n審判の場で、交渉はいよいよ大詰めを迎える。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "弁護士とともに証拠を示して堂々と主張する", "next": "negotiation_pressure_tactics" },
      { "text": "場の空気に飲まれて会社の提示額で妥協する", "next": "quick_low_settlement" }
    ]
  },

  "negotiation_pressure_tactics": {
    "text": "交渉が進む中、会社側が圧力をかけてきた。\n\n人事部長「これ以上騒ぐなら、退職勧告もあり得るぞ」\n\n弁護士「それは脅迫です。記録しておきます」\n\nどう対応する？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "脅迫として記録し交渉継続", "next": "settlement_amount_negotiation" },
      { "text": "怖くなって妥協する", "next": "intimidation_success" },
      { "text": "激怒して交渉打ち切り", "next": "lawyer_negotiation_breakdown" }
    ]
  },

  "settlement_amount_negotiation": {
    "text": "脅迫を記録したことで、会社側の態度が軟化した。\n\n会社「...では、この金額ではどうでしょうか？」\n\n弁護士「我々はもっと上の金額を提案します」\n\n会社「それは...」\n\nどこまで粘る？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士と相談して妥当な金額で合意", "next": "company_counteroffer" },
      { "text": "すぐに会社の提示額で受け入れる", "next": "quick_low_settlement" },
      { "text": "絶対に満額を譲らない", "next": "lawyer_negotiation_breakdown" }
    ]
  },

  "company_counteroffer": {
    "text": "弁護士「この金額で合意しましょう。これ以上は時間がかかるだけです」\n\n会社「...分かりました。和解金に加えて労働環境改善の約束ではどうですか？」\n\n弁護士「十分な条件です。受け入れましょう」\n\n和解契約書が作成された。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士と一緒に契約書を精査", "next": "settlement_agreement_review" },
      { "text": "ざっと読んで即座に署名", "next": "unfair_contract_terms" },
      { "text": "契約に不満で拒否する", "next": "lawyer_negotiation_breakdown" }
    ]
  },

  "settlement_agreement_review": {
    "text": "和解契約書が届いた。\n\n弁護士「署名の前に、契約書の中身をしっかり確認しておきましょう。不利な条項が紛れていないか、一緒に見ていきます」\n\n分厚い契約書を前に、早く解放されたいという気持ちもよぎる。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士と一条ずつ精査し、納得してから署名する", "next": "receive_settlement_money" },
      { "text": "早く終わらせたくて確認を切り上げ署名する", "next": "unfair_contract_terms" }
    ]
  },

  "lawyer_demanding_negotiation": {
    "text": "強気で全面的な改善を要求することにした。\n\n弁護士「未払い残業代の全額支払い、パワハラ責任者の懲戒、労働環境の全面改善を要求します」\n\n会社側弁護士「そんな無茶な...」\n\n弁護士「労基法違反は明白です。応じなければ裁判も辞しません」\n\n会社側が青ざめる。数日後、会社から妥協案が来た。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "会社の妥協案を受け入れる", "next": "lawyer_accept_compromise" },
      { "text": "さらに厳しい条件を要求する", "next": "lawyer_push_further" }
    ]
  },

  "lawyer_gradual_plan": {
    "text": "段階的改善案を提示することにした。\n\n弁護士「まずは来月から残業代の正規支払いから始めましょう。その後、パワハラ対策と有給取得の改善に進めます」\n\n会社側「それなら協力できそうだ」\n\n歩み寄りができた。段階的ですが、確実な改善が見込める。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "段階的改善を受け入れる", "next": "lawyer_gradual_success" },
      { "text": "各段階の期限を明記させる", "next": "lawyer_set_deadlines" }
    ]
  },

  "lawyer_listen_first": {
    "text": "会社の最初の提案を聞くことにした。\n\n会社側弁護士「残業代については、計算方法の見直しで対応したいと思います」\n\n弁護士「どの程度の改善ですか？」\n\n会社側弁護士「月額わずかな補償で」\n\n弁護士「それは不十分です。法定賃金での全額支払いが必要です」\n\n交渉が本格化する。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士の指示で交渉を進める", "next": "follow_lawyer_advice" },
      { "text": "自分の主張を強く出す", "next": "assert_own_demands" }
    ]
  },

  "lawyer_demand_full_amount": {
    "text": "全額請求を貫くことにした。\n\n弁護士「未払い残業代の全額の支払いを要求します」\n\n会社「そんなに払える訳ない」\n\n弁護士「では正式な手続きで決着をつけましょう」\n\n会社が折れ、満額に近い金額での和解案がテーブルに乗った。あとは弁護士に任せて、正式な交渉で詰めていくだけだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士に正式な交渉を一任して詰めてもらう", "next": "company_initial_response" },
      { "text": "それでも足りないと最後までゴネ続ける", "next": "lawyer_negotiation_breakdown" }
    ]
  },

  "lawyer_litigation_threat": {
    "text": "裁判を辞さない姿勢を見せて交渉することにした。\n\n弁護士「これは明らかな労基法違反です。裁判になれば、会社は敗訴します」\n\n会社側弁護士「...了解しました。正式に協議させてください」\n\n会社も態度を軟化させ、交渉のテーブルにつくことになった。\n\n「ここからが詰めの交渉だ」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士に正式な交渉を一任する", "next": "company_initial_response" },
      { "text": "さらに交渉を続ける", "next": "lawyer_demand_full_amount" }
    ]
  },

  "lawyer_accept_compromise": {
    "text": "会社の妥協案を軸に進めることにした。\n\n弁護士「未払い残業代に加え、パワハラ被害の慰謝料、今後の労働環境改善でいかがでしょうか」\n\n会社側「それで」\n\n現実的な金額での和解の大枠が見えてきた。完全な勝利ではないが、納得のいく方向だ。あとは弁護士が正式な交渉で条件を詰めていく。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士に正式な交渉を一任して詰めてもらう", "next": "company_initial_response" },
      { "text": "ここで打ち切って転職活動を始める", "next": "first_interview" },
      { "text": "改善された会社で働き続ける", "next": "continue_improved_company" }
    ]
  },

  "lawyer_push_further": {
    "text": "さらに厳しい条件を要求することにした。\n\n弁護士「これ以上は譲れない金額での和解が最低ラインです」\n\n会社側弁護士「それは...無理です」\n\n交渉が膠着状態に。弁護士は「裁判に持ち込むか、現在の提案で妥協するか」と言った。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "最終提案を受け入れる", "next": "lawyer_accept_compromise" },
      { "text": "裁判を決行する", "next": "lawyer_litigation_threat" }
    ]
  },

  "lawyer_gradual_success": {
    "text": "段階的改善を受け入れることにした。\n\n第1段階：残業代の適正支払い開始\n第2段階（3ヶ月後）：パワハラ対策の強化\n第3段階（6ヶ月後）：有給取得率80%以上を実現\n\n実際に改善が進み始めた。段階的ですが、確実な前進だ。\n\nこの勢いでさらなる改革を進めるべきか？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [
      { "text": "ここで戦いを終える", "next": "moderate_improvement_ending" },
      { "text": "改善の進捗を監視し続ける", "next": "monitor_company_improvement" }
    ]
  },

  "lawyer_set_deadlines": {
    "text": "各段階の期限を明記させることにした。\n\n弁護士「来月末までに残業代支払い、3ヶ月以内にパワハラ対策、6ヶ月以内に有給改善。期限を過ぎたら罰則と」\n\n会社側「わかりました」\n\nしっかりした契約書を作成。期限を逃すことはできない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "改善の進捗を確認する", "next": "lawyer_gradual_success" },
      { "text": "毎月の監視体制を整える", "next": "monitor_company_improvement" },
      { "text": "期限を待つ間に転職も検討", "next": "first_interview" }
    ]
  },

  "follow_lawyer_advice": {
    "text": "弁護士の指示で交渉を進めることにした。\n\n弁護士「法定賃金での全額支払い、これが最低条件です」\n\n交渉が何度も行われ、会社もようやく態度を軟化させてきた。\n\n弁護士の専門的なアドバイスが功を奏し、和解への道筋が見えてきた。あとは正式な交渉で詰めていくだけだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士に正式な交渉を一任して詰めてもらう", "next": "company_initial_response" },
      { "text": "改善された会社に残る", "next": "continue_improved_company" }
    ]
  },

  "assert_own_demands": {
    "text": "自分の主張を強く出すことにした。\n\n「こんな端金は馬鹿にしてる。法定通りに払え」\n\n会社側が怒った。\n\n弁護士「自分で交渉するのは避けた方が...」\n\n会社の対応が悪くなった。最終的に相場よりかなり低い和解に留まった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "低額の和解を受け入れる", "next": "lawyer_low_settlement" },
      { "text": "交渉を打ち切る", "next": "lawyer_negotiation_breakdown" }
    ]
  },

  "lawyer_additional_claim": {
    "text": "是正勧告だけでは終わらせない。正式に弁護士を雇い、未払い残業代に加えて、報復人事やパワハラへの慰謝料も含めた追加請求をすることにした。\n\n弁護士「これだけ証拠が揃っていれば、慰謝料もしっかり請求できます。ただ、会社は簡単には認めないでしょう。粘り強くいきましょう」\n\n「お願いします。とことん戦います」\n\nいよいよ、弁護士を立てた本格的な交渉が始まる。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士に交渉を一任して進める", "next": "lawyer_individual_negotiation" },
      { "text": "焦って自分から会社に金額を提示してしまう", "next": "quick_low_settlement" }
    ]
  },

  "lawyer_low_settlement": {
    "text": "低額の和解を受け入れることにした。\n\nこの金額...満足ではないが、これ以上交渉できない状況だ。\n\n弁護士「申し訳ありません。もう少し交渉の進め方が...」\n\n結局、自分の強い発言が交渉を悪くしてしまった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "低額の和解金を受け取る", "next": "lawyer_low_settlement_accept" },
      { "text": "納得できず、交渉を打ち切ってしまう", "next": "lawyer_negotiation_breakdown" },
      { "text": "諦めてこれで終わりにする", "next": "lawyer_low_settlement_accept" }
    ]
  },

  "lawyer_low_settlement_accept": {
    "text": "低額の和解金を受け取った。\n\n「少ないけど、これ以上は無理か...」\n\n弁護士「本来ならもっと取れていたんですが...」\n\n和解金で転職活動をサポートしてもらい、新しい会社を探すことにした。",
    "background": "/images/bg/beach.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [
      { "text": "転職活動を本格的に始める", "next": "first_interview" },
      { "text": "改善された会社に残る", "next": "continue_improved_company" }
    ]
  },

  "receive_settlement_money": {
    "text": "半年間の交渉が、ついに決着した。\n\n弁護士からの連絡。「和解が成立しました。未払い残業代と慰謝料、合わせてまとまった金額です」\n\n信じられない。銀行口座に振り込まれた和解金を見て、涙が溢れた。\n\n証拠を集め、弁護士と共に戦い続けた日々。会社からの圧力にも屈せず、粘り強く交渉を続けた成果だ。\n\n「専門家の力を借りて、本当に良かった」\n\nこの資金で、新しい会社での新しい人生をスタートできる。もう二度と、ブラック企業で消耗することはない。\n\n弁護士に深く頭を下げた。「ありがとうございました」\n\n【グッドエンド：弁護士による和解成功】",
    "background": "/images/bg/beach.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": []
  },

  "lawyer_negotiation_breakdown": {
    "text": "交渉を打ち切ることにした。\n\n「法定通りに払わないなら裁判だ」\n\nしかし交渉をぶち壊してしまった。会社は弁護士を通さず、直接人事部に呼び出してきた。\n\n人事部「君、我が社に不満があるなら辞めてもらっていいよ」\n\n\"逆提案\"をされてしまった。\n\n【バッドエンド：交渉破裂で退職勧告】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "incompetent_lawyer": {
    "text": "安い弁護士に依頼した。\n\n弁護士「まあ、やってみますよ」\n\n交渉が始まったが、弁護士の知識が明らかに不足している。\n\n会社側弁護士「労働基準法第何条ですか？」\n弁護士「え、と...」\n\n会社にいいようにあしらわれ、結局すずめの涙ほどの和解金で終了。\n\n安物買いの銭失いだった。\n\n【バッドエンド：無能な弁護士で大損失】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "lawyer_refuses_case": {
    "text": "弁護士に曖昧な説明だけをした。\n\n弁護士「...具体的な証拠はありますか？」\n\n「いえ、まだ集めてないんですが...」\n\n弁護士「申し訳ありませんが、証拠がない案件は受任できません」\n\n「え？」\n\n「勝訴の見込みが低いですし、費用倒れになる可能性が高いです」\n\n弁護士に断られてしまった。\n\n【バッドエンド：準備不足で弁護士に受任拒否される】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "lawyer_initial_consultation_bad": {
    "text": "知人の紹介で適当に決めた弁護士に相談した。\n\n弁護士「ふむ、労働問題ですか。専門外なんですけどね」\n\n「え？でも紹介されて...」\n\n「まあ、やれるだけやってみますよ」\n\n専門外の弁護士では、会社側に太刀打ちできず、交渉は失敗。\n\n弁護士費用だけ取られて終わった。\n\n【バッドエンド：専門外の弁護士で失敗】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "client_lawyer_conflict": {
    "text": "弁護士の戦略に納得できず、自分の意見を強く主張した。\n\n「私は絶対に全額請求したいんです！」\n\n弁護士「しかし、現実的には...」\n\n「弁護士なら勝たせてください！それが仕事でしょ！」\n\n弁護士「...申し訳ありませんが、この案件から降ります」\n\n弁護士との関係が破綻し、契約解除。\n\n新しい弁護士を探す羽目に。\n\n【バッドエンド：弁護士と対立して契約解除】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "intimidation_success": {
    "text": "会社の脅迫に怖くなってしまった。\n\n人事部長「退職勧告だぞ？家族は大丈夫か？」\n\n「...分かりました。和解します」\n\n弁護士「ちょっと待ってください！」\n\n「もういいんです...」\n\n結局、雀の涙ほどの低額和解で終了。\n\n会社の脅迫に屈してしまった。\n\n【バッドエンド：会社の脅迫に屈して低額和解】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "quick_low_settlement": {
    "text": "「早く終わらせたいので、この金額で合意します」\n\n弁護士「え？もっと粘れば倍以上取れますよ」\n\n「いえ、もう疲れました...」\n\n結局、相場をはるかに下回る低額和解で終了。\n\n弁護士「もったいない...」\n\n本来なら何倍も取れたはずなのに、安易に妥協してしまった。\n\n【バッドエンド：安易な妥協で大幅に損をする】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "unfair_contract_terms": {
    "text": "和解契約書をざっと読んで署名した。\n\n弁護士「ちょっと待って、まだ確認が...」\n\n「もう大丈夫です。早く終わらせたいので」\n\n数日後、和解金が振り込まれたが...\n\n弁護士「契約書に『今後一切の請求権を放棄する』という条項が...これ、追加の慰謝料請求ができませんよ」\n\n「え...」\n\n不利な条項を見落とし、後悔が残る和解となった。\n\n【バッドエンド：契約書の不利な条項を見落とす】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "labor_inspection": {
    "text": "労働基準監督署の窓口は、思っていたより静かだった。\n\n向かいに座った職員は、明細の数字を見て、もう一度見た。\n\n「残業は、月にどのくらいですか」\n\n「80時間は、超えていると思います」\n\n「残業には、2割5分以上の割増賃金が必要です。これは、話を聞かせてもらう必要がありますね」\n\n責められているわけではないのに、泣きそうになった。\n\n「働いた時間が分かるものは、ありますか」\n\n答えられなかった。働いた証拠を残そうなんて、考えたこともなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "一人では心細い。仲間を集めて、組合を作る", "next": "form_union_three" },
      { "text": "自分の分を取り返すため、弁護士を探す", "next": "consult_lawyer_first" },
      { "text": "名前を伏せて申告できないか、聞いてみる", "next": "plan_anonymous_report" }
    ]
  },

  "plan_anonymous_report": {
    "text": "匿名申告について考えることにした。\n\n署員「申告者の特定は不要です。ただし、できれば証拠があると調査が進みやすくなります」\n\n「どんな証拠が必要ですか？」\n\n署員「給与明細、勤務時間の記録、パワハラの録音など、違反を証明するものなら何でもいいです」\n\n「準備して来月申告します」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "証拠を集める", "next": "gather_evidence_carefully" },
      { "text": "給与明細だけで申告する", "next": "report_with_minimal_evidence" },
      { "text": "同期にも証拠集めを手伝ってもらう", "next": "gather_evidence_with_colleague" }
    ]
  },

  "gather_evidence_carefully": {
    "text": "慎重に証拠を集めることにした。\n\n・給与明細をコピー\n・勤務時間の記録をつける\n・パワハラ発言を録音\n・メールでの不当な指示を保存\n\n1ヶ月かけて、しっかりした証拠を集めた。\n\n「これなら申告しても大丈夫だろう」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "申告書を提出する", "next": "submit_evidence_report" },
      { "text": "さらに追加で証拠を集める", "next": "gather_more_evidence" },
      { "text": "証拠集めがバレてしまう", "next": "evidence_discovered" }
    ]
  },

  "gather_evidence_with_colleague": {
    "text": "同期に証拠集めを手伝ってもらうことにした。\n\n同期「俺たちでやるんだ」\n「そう。一人より二人の方が証拠も集めやすいし」\n\n給与明細、勤務記録、録音、メール...\n\n二人で手分けして、2週間で十分な証拠を集めた。\n\n「これで大丈夫」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "申告書を提出する", "next": "submit_evidence_report" },
      { "text": "複数人で申告の力を強める", "next": "multi_person_report" },
      { "text": "複数人での証拠集めがバレてしまう", "next": "evidence_discovered" }
    ]
  },

  "report_with_minimal_evidence": {
    "text": "給与明細だけで申告することにした。\n\n「早く動いた方が得策だ」\n\n労働基準監督署に申告を提出。\n\n署員「証拠は給与明細だけですか？」\n「はい。他の証拠は...」\n\n「少し弱いですが、調査は開始します」\n\n会社への調査は始まったが、強制力は弱いかもしれない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "追加の証拠をすぐに送る", "next": "rush_evidence_submission" },
      { "text": "調査の進行を見守る", "next": "wait_investigation_results" }
    ]
  },

  "gather_more_evidence": {
    "text": "さらに追加で証拠を集めることにした。\n\n弁護士に相談しながら、より詳しい記録を集める。\n\n・具体的な業務内容と時間\n・パワハラの詳細な記録\n・他の従業員の被害証言\n\nさらに1ヶ月かけて、圧倒的な証拠量を集めた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "完全な証拠とともに申告", "next": "submit_evidence_report" },
      { "text": "同僚と共に複数人で申告", "next": "multi_person_report" }
    ]
  },

  "multi_person_report": {
    "text": "複数人での申告で力を強めることにした。\n\n同期の他に、後輩も申告に参加することにした。\n\n3人での申告により、労働基準監督署も全社調査に乗り出した。\n\n「複数人だと説得力が違う」\n\nさらに行動を起こすべきか？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "この機会に労働組合を正式に結成", "next": "form_union_three" },
      { "text": "弁護士を立てて団体交渉", "next": "lawyer_group_negotiation" },
      { "text": "調査結果だけで満足する", "next": "moderate_improvement_ending" }
    ]
  },

  "rush_evidence_submission": {
    "text": "追加の証拠をすぐに労働基準監督署に送ることにした。\n\n署員「ああ、これで強制力が出てきますね」\n\n追加の録音やメール記録で、会社の違法性が明確になった。\n\n署員「これは指導だけでは済みませんね。最低でも是正勧告を出します」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "是正勧告を見守る", "next": "continue_improved_company" },
      { "text": "弁護士に依頼して慰謝料請求", "next": "consult_lawyer_first" },
      { "text": "労働組合を結成する", "next": "form_union_three" }
    ]
  },

  "submit_evidence_report": {
    "text": "十分な証拠を集めて申告書を提出した。\n\n署員「このような詳しい記録はいいですね。調査が進みやすくなります」\n\n2週間後、会社に是正勧告が届いた。\n\n会社側も無視できない状況になった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "会社の改善状況を見守る", "next": "continue_improved_company" },
      { "text": "弁護士を雇って追加請求する", "next": "lawyer_additional_claim" },
      { "text": "この機会に転職活動を始める", "next": "first_interview" }
    ]
  },

  "wait_investigation_results": {
    "text": "労働基準監督署の調査が進んだ。\n\n2週間後、是正勧告が会社に届いた。\n\n「残業代の支払い、パワハラの改善、有給取得の推進」\n\n会社側も改善にようやく動き始めた。\n\nただし、これだけでは不十分かもしれない。さらに行動するべきか？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士に依頼して個人で戦う", "next": "consult_lawyer_first" },
      { "text": "この程度の改善で満足する", "next": "moderate_improvement_ending" }
    ]
  },

  "monitor_company_improvement": {
    "text": "会社の改善状況を監視することにした。\n\n・残業代の支払い: 完全に支払われるように改善\n・パワハラの相談窓口: 設置完了\n・有給取得率: 80%以上に改善\n\nようやく普通の労働環境になり始めた。\n\nしかし、これで本当に十分だろうか？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [
      { "text": "この成果で妥協する", "next": "moderate_improvement_ending" },
      { "text": "せっかくの改善を捨てて転職に踏み切る", "next": "transfer_regret" }
    ]
  },

  "continue_improved_company": {
    "text": "改善された会社で、しばらく働き続けることにした。\n\n是正勧告や交渉のおかげで、残業代は前より支払われるようになり、定時で帰れる日も増えてきた。\n\nだが、根っこの体質が変わったわけではない。上司の高圧的な態度はふとした時に顔を出すし、有給はまだ取りづらい空気が残っている。\n\n「ここで満足していいのか、それとも――」\n\nまだ、できることはあるのかもしれない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "今の改善で十分だと、ここで区切りをつける", "next": "moderate_improvement_ending" },
      { "text": "安定した今のうちに、より良い会社へ転職する", "next": "transfer_regret" }
    ]
  },

  "moderate_improvement_ending": {
    "text": "ある程度の改善が見られたので、これで満足することにした。\n\n・残業代は一部支払われるようになった（ただし法定基準には届かず）\n・パワハラは多少マシになった（完全には無くならず）\n・有給は年に数回取れるようになった（取りづらい空気は残る）\n\n半年後、また新しい問題が出てきた。\n根本的な改革をしなかったため、会社の体質は変わらないまま。\n\n「もっと徹底的に戦えば良かったのかな...」\n\n中途半端な改善で妥協してしまった自分に、後悔が残る。\n\n【バッドエンド：中途半端な改善で妥協】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "transfer_regret": {
    "text": "せっかく改善されてきた職場を、自ら手放すことにした。\n\n「もっと良い会社が、どこかにあるはずだ」\n\nそう信じて退職し、転職活動に踏み切った。だが、現実は甘くなかった。\n\n書類選考はなかなか通らず、面接でも前職への不満ばかりが口をついて出てしまう。手応えのないまま、時間と貯金だけが減っていく。\n\n気づけば、ようやく変わり始めていたあの職場は、もう戻れない場所になっていた。\n\n「あの時、せっかく良くなりかけていたのに……」\n\n隣の芝生を求めて足場を手放した後悔だけが、静かに残った。\n\n【バッドエンド：改善された職場を手放して後悔】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "evidence_discovered": {
    "text": "証拠集めをしていたことが、ついに会社にバレた。\n\n人事部「給与明細のコピー、勤務記録、録音...何のつもりだ？」\n\n「...それは...」\n\n人事部長「君は我が社の秘密を外部に漏らそうとしている。もう来なくていい」\n\n退職勧告を突きつけられた。証拠を集めようとしたことが、逆に自分の首を締めた。\n\n【バッドエンド：証拠集めがバレて退職勧告】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_route": {
    "text": "「組合？」佐伯は声を落とした。「うちにはないだろ、そんなの」\n\n「ないなら、作れないのかな」\n\n言ってから、自分で驚いた。愚痴のつもりだったのに、少しだけ本気の声が出た。\n\n佐伯は部長の席をちらりと見て、明細を小さく折りたたんだ。\n\n「作った次の日に、俺たちの席が残ってると思うか」\n\n思わない。だから今まで、誰も言わなかったのだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "それでも、作り方を調べてみる", "next": "research_union" },
      { "text": "会社を変えるより、自分が移る道を選ぶ", "next": "job_hunt_start" },
      { "text": "まず、外の窓口である労基署に聞きに行く", "next": "labor_inspection" }
    ]
  },

  "research_union": {
    "text": "組合は、特別な人でなくても作れるらしい。\n\n会社は、組合との話し合いを、正当な理由なく断れない。組合に入ったことを理由に、辞めさせることもできない。\n\n画面の文字を、佐伯と並んで読んだ。\n\n「書いてあることと、うちの会社がやることは、別だけどな」\n\n佐伯の言うとおりだった。守ってくれる決まりがあっても、最初の一歩を踏み出すのは、俺たちだ。\n\n部長の足音がして、画面を閉じた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "信頼できる人に、一人ずつ声をかける", "next": "union_member_recruitment" },
      { "text": "巻き込む怖さが勝ち、一人で会社を出る準備をする", "next": "job_hunt_start" },
      { "text": "労基署で、会社のしていることを確かめる", "next": "labor_inspection" }
    ]
  },

  "union_member_recruitment": {
    "text": "労働組合を作るには、信頼できるメンバーが必要だ。\n\n誰を誘うべきか...。給湯室で同期と後輩に声をかけてみた。\n\n同期「俺も残業代の件でマジで困ってる。やろうぜ」\n後輩「僕も！部長のパワハラに我慢の限界です」\n\n2人とも即座に賛同してくれた。でも、これ以上人数を増やすべきか？\n\n大人数なら力になるが、情報が漏れて会社に潰されるリスクも高まる。\n\n「慎重に進めないと...」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "信頼できる3人だけで始める", "next": "union_preparation_meeting" },
      { "text": "すぐに大人数を集めて力を見せる", "next": "union_info_leak" },
      { "text": "一人で始めるのが一番安全", "next": "union_solo_failure" }
    ]
  },

  "union_preparation_meeting": {
    "text": "3人で密かに準備会議を開いた。喫茶店の奥の席で、声を潜めて話す。\n\n同期「でも法律のことよく分からないよな」\n後輩「間違えたら会社に訴えられるんじゃ...」\n\n「確かに...労働組合法とか、ちゃんと勉強しないとマズイかも」\n\nネットで調べると、不当労働行為、団体交渉権、労働協約...難しい用語がたくさん出てくる。\n\n「これ、生半可な知識じゃヤバいぞ」\n\n慎重に進めるべきか、勢いで行動するべきか。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "労働法の勉強会を開く", "next": "union_registration_process" },
      { "text": "勉強は後回し、すぐに行動", "next": "union_legal_mistake" },
      { "text": "会社に事前相談して認めてもらう", "next": "union_crushed_early" }
    ]
  },

  "union_registration_process": {
    "text": "労働法を勉強し、組合規約を作成した。\n\n「労働組合として正式に登録すべきかな？」\n\n同期「登録しないとダメなの？」\n\n「登録しないと団体交渉権が認められない可能性がある。でも登録すると会社にバレるリスクも...」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "正式に労働組合として登録する", "next": "form_union_three" },
      { "text": "非公式なグループのまま進める", "next": "informal_group_failure" },
      { "text": "登録は後回しにして先に行動", "next": "company_union_busting" }
    ]
  },

  "form_union_three": {
    "text": "正式に労働組合を結成した！\n\n労働基準監督署に組合結成を届け出た。これで法的に保護された労働組合だ。\n\n「組合名は『○○会社労働組合』で登録したぞ」\n「よし、これで団体交渉権がある。会社は拒否できない」\n\n組合規約を作成し、役員を選出。委員長は俺がやることになった。\n\n「いよいよだな。ここからが本当の戦いだ」\n\n数日後...人事部の様子がおかしい。何かが起きている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "様子を見る", "next": "company_union_busting" },
      { "text": "すぐに団体交渉を申し入れる", "next": "company_union_busting" }
    ]
  },

  "company_union_busting": {
    "text": "人事部長が組合員を個別に呼び出し始めた。\n\n後輩が真っ青な顔で戻ってきた。\n\n後輩「『組合なんかやめて、真面目に仕事しろ』って...脅されました」\n\n「それ完全に不当労働行為じゃん！」\n\nどう対応する？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "不当労働行為として詳細に記録する", "next": "union_member_wavering" },
      { "text": "怒って人事部長に詰め寄る", "next": "violent_confrontation" },
      { "text": "怖くなって組合を解散する", "next": "union_dissolution" }
    ]
  },

  "union_member_wavering": {
    "text": "不当労働行為を記録していたところ、さらに事態が悪化した。\n\n同期「実は...人事部長から課長職への昇進を提示された。ただし組合を抜ける条件で」\n\n後輩「僕もです...ボーナス増額の話をされました」\n\n会社の分断工作だ。どうする？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "冷静に組合の意義を説明する", "next": "gather_union_evidence" },
      { "text": "『昇進を受けていいよ』と勧める", "next": "union_split" },
      { "text": "感情的に『裏切り者！』と非難", "next": "union_internal_conflict" }
    ]
  },

  "gather_union_evidence": {
    "text": "「みんな、冷静に考えよう。会社は俺たちを分断しようとしてる」\n\n「今ここで負けたら、この会社は何も変わらない」\n\n同期「...そうだな。一緒にやろう」\n後輩「僕も最後まで付き合います」\n\n「よし、不当労働行為の証拠を組織的に集めよう」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "組合員全員で組織的に証拠収集", "next": "union_legal_support" },
      { "text": "自分一人で証拠を集める", "next": "evidence_discovered" },
      { "text": "証拠なしですぐ交渉開始", "next": "union_legal_mistake" }
    ]
  },

  "union_legal_support": {
    "text": "証拠を集めたが、法的な知識が不足している。\n\n同期「労働組合専門の弁護士がいるって聞いたけど」\n\n「費用がかかるけど...ここは専門家の力を借りるべきかも」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "労働組合専門の弁護士に依頼", "next": "demand_overtime_pay" },
      { "text": "自力で法律を解釈して進める", "next": "union_legal_mistake" },
      { "text": "費用をケチって一般の弁護士", "next": "weak_union_settlement" }
    ]
  },

  "demand_overtime_pay": {
    "text": "ついに団体交渉の日が来た。\n\n労働組合側は弁護士と組合員3名。会社側は人事部長、取締役、そして会社側の弁護士。\n\n緊張が走る会議室。証拠資料を机に並べ、深呼吸する。\n\n「それでは、労働基準法に基づき、残業代の全額支払いを要求します」\n\n人事部長「残業代110円は既に支払っている。これ以上は会社として無理だ」\n\n「110円では法定最低賃金にすら届いていません」\n\nここが正念場だ。どう切り出す？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "弁護士同席で冷静に法的根拠を説明", "next": "first_negotiation_tactics" },
      { "text": "感情的に怒りをぶつける", "next": "lawyer_negotiation_breakdown" },
      { "text": "低い金額から交渉開始する", "next": "weak_union_settlement" }
    ]
  },

  "first_negotiation_tactics": {
    "text": "弁護士「労働基準法第37条に基づき、時間外労働は25%以上の割増賃金が必要です」\n\n「我々の計算では、過去2年分の未払い残業代は1人あたりかなりの額にのぼります」\n\n会社側弁護士「そんな金額は払えない。会社が潰れます」\n\n人事部長が組合員の一人に目配せをした...。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "会社の分断工作を警戒する", "next": "company_divide_strategy" },
      { "text": "交渉を続行する", "next": "company_divide_strategy" }
    ]
  },

  "company_divide_strategy": {
    "text": "休憩時間、人事部長が後輩を別室に呼び出した。\n\n30分後、後輩が戻ってきた。\n\n後輩「実は...個別に和解金を出すから抜けてくれって言われました」\n\n「それ、組合を分断する作戦だぞ！」\n\nどう対応する？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "団結を守り、個別交渉を拒否", "next": "cut_executive_pay" },
      { "text": "『個別交渉してもいいよ』と言う", "next": "union_split" },
      { "text": "強硬姿勢で即座に交渉打ち切り", "next": "lawyer_negotiation_breakdown" }
    ]
  },

  "cut_executive_pay": {
    "text": "「赤字経営なら、まず役員報酬を削減すべきでは？」\n\n人事部長の顔が真っ赤になる。\n\n「生意気な口を叩くな！お前らなんか...」\n\n弁護士が止めに入るが、人事部長は続ける。\n\n「クビにしてやる！」\n\n録音してて良かった...。この発言、いつ出すべきか？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "交渉が膠着した時まで待つ", "next": "recording_evidence_timing" },
      { "text": "今すぐ録音を提示して優位に立つ", "next": "evidence_backfire" },
      { "text": "録音を隠したまま交渉継続", "next": "union_legal_mistake" }
    ]
  },

  "recording_evidence_timing": {
    "text": "交渉は膠着状態に。会社は一部支払いでお茶を濁そうと提案してきた。\n\n「それでは不十分です」\n\n会社側弁護士「これ以上は無理だ。裁判になってもいいのか？」\n\n「分かりました...では、これを聞いてください」\n\n録音を流す。人事部長の「クビにしてやる！」という音声が響く。\n\n会社側、完全に青ざめた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "この機会に冷静に全額支払いを要求", "next": "negotiation_final_stage" },
      { "text": "勢いに任せて慰謝料まで一気に上乗せ要求", "next": "lawyer_negotiation_breakdown" }
    ]
  },

  "negotiation_final_stage": {
    "text": "録音証拠の威力は絶大だった。\n\n会社側弁護士「...分かりました。一部の支払いで和解しませんか？」\n\n弁護士「いえ、未払い分の満額の支払いを求めます」\n\n会社側「それは...」\n\nここが正念場だ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "満額の支払いまで粘る", "next": "win_overtime_pay" },
      { "text": "妥協して一部の支払いで合意", "next": "weak_union_settlement" },
      { "text": "さらに慰謝料も請求する", "next": "lawyer_negotiation_breakdown" }
    ]
  },

  "win_overtime_pay": {
    "text": "ついに残業代全額の支払いを勝ち取った！\n\n「月給が5万円も上がった...」\n「組合作って本当に良かった」\n\n同期「他の部署の人たちも羨ましがってるよ。組合に入りたいって10人以上から連絡来てる」\n\n「これは...組合を全社に広げるチャンスかも」\n\nでも、慎重に進めないと管理職の反発が...。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "慎重に他部署に声をかける", "next": "union_expansion_planning" },
      { "text": "勢いで全社に呼びかける", "next": "premature_expansion" },
      { "text": "3人のままで満足する", "next": "small_union_success" }
    ]
  },

  "union_expansion_planning": {
    "text": "他部署に慎重にアプローチした。\n\n営業部「俺も残業代欲しい。組合入れてくれ」\n企画部「パワハラも問題になってる。一緒に戦いたい」\n\n1ヶ月で組合員は20人に増えた。\n\nしかし、管理職たちが緊急会議を開いているという情報が...。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "管理職の動きを警戒し、慎重に足場を固める", "next": "management_resistance" },
      { "text": "勢いそのままに一気に全社へ呼びかける", "next": "premature_expansion" }
    ]
  },

  "management_resistance": {
    "text": "管理職たちが組合拡大に激しく抵抗し始めた。\n\n課長「組合なんか作って、会社を潰す気か！」\n部長「お前らのせいで俺の評価が下がったんだぞ！」\n\n他部署の組合員が脅されている...。どう対応する？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "労基署と連携して不当労働行為で対抗", "next": "company_reform_negotiation" },
      { "text": "管理職と直接対決する", "next": "union_internal_conflict" },
      { "text": "引き下がって3人体制に戻る", "next": "small_union_success" }
    ]
  },

  "company_reform_negotiation": {
    "text": "労基署と連携し、不当労働行為として正式に申告。\n\n労基署の調査が入り、管理職のパワハラも明るみに出た。\n\n会社「...分かりました。全社的な労働環境改善に取り組みます」\n\n組合と会社の間で、包括的な改革案が協議された。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "段階的な改革案を提示する", "next": "company_wide_union" },
      { "text": "一気に全ての要求を押し通す", "next": "premature_expansion" },
      { "text": "現状維持で妥協する", "next": "small_union_success" }
    ]
  },

  "company_wide_union": {
    "text": "1年間の戦いが、ついに実を結んだ。\n\n労働組合は全社に拡大し、従業員の8割が加入。会社との交渉を重ね、包括的な労働環境改革が実現した。\n\n残業代は法定通り支払われ、月給が平均5万円アップ。タバコ休憩は15分以内に制限され、飲み会の強制参加は完全に禁止。セクハラ・パワハラの相談窓口が設置され、有給取得率は90%以上に改善した。\n\n「あの時、一人で耐えずに声を上げて良かった」\n\n後輩が笑顔で定時退社する姿を見て、心から思う。\n\n組合委員長として、仲間と共に会社を変えることができた。これが、本当の勝利だ。\n\n【グッドエンド：労働組合で会社改革成功】",
    "background": "/images/bg/beach.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": []
  },

  "union_solo_failure": {
    "text": "同期も後輩も「やろう」と言ってくれていた。それでも――\n\n「巻き込んで、もし二人まで潰されたら申し訳ない。一人なら、会社にバレるリスクも少ないはずだ」\n\nそう考えて、賛同してくれた二人にもあえて声をかけず、たった一人で組合結成の準備を進めることにした。\n\nだが、たった一人の「組合」では、会社に何の圧力もかけられない。仲間と束になってこそ交渉の力は生まれるのに、一人きりの声は、あっさり黙殺された。\n\n人事部「組合？一人で何を言ってるんだ」\n\nまともに取り合ってもらえないまま、声を上げる気力も少しずつ尽きていった。\n\n「やっぱり、あの二人を頼ればよかったのかな……」\n\n結局、何も変えられないまま、また同じ毎日が続いていく。\n\n【バッドエンド：一人で抱え込み組合が成立せず空回り】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_info_leak": {
    "text": "大人数に声をかけたところ、その中に会社のスパイがいた。\n\n翌日、人事部長に呼び出される。\n\n人事部長「労働組合を作ろうとしてるそうだな？」\n\n「それは...」\n\n「会社の和を乱す行為は許さない。配置転換だ」\n\n組合結成前に、メンバーは全員バラバラの部署に飛ばされてしまった。\n\n【バッドエンド：情報漏洩で組合が潰される】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_legal_mistake": {
    "text": "法律の知識がないまま交渉を進めた結果、重大なミスを犯してしまった。\n\n会社側弁護士「あなた方の要求は法的根拠がありません」\n\n「え？でもネットには...」\n\n「それは誤った情報です。むしろ業務妨害で訴えることもできますよ」\n\n法的知識不足で、組合活動は失敗に終わった。\n\n【バッドエンド：法的知識不足で組合活動失敗】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_crushed_early": {
    "text": "「労働組合を作りたいんですが...」と会社に相談したところ。\n\n人事部長「労働組合？そんなもの必要ない。うちには社員会があるだろう」\n\n「でも、団体交渉権が...」\n\n「会社の方針に従えないなら、辞めてもらって構わない」\n\n会社に先手を打たれ、組合結成は頓挫。メンバーは脅されて全員が退職を選んだ。\n\n【バッドエンド：会社に先手を打たれて組合潰される】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "informal_group_failure": {
    "text": "正式な登録をせず、非公式なグループとして活動を続けた。\n\n団体交渉を申し入れたが...\n\n会社側弁護士「あなた方は労働組合として登録していません。団体交渉権はありません」\n\n「え？でも3人以上いれば...」\n\n「登録のない任意団体に団体交渉権は認められません」\n\n法的な保護を受けられず、活動は失敗に終わった。\n\n【バッドエンド：非公式グループで団体交渉権なし】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "violent_confrontation": {
    "text": "人事部長の部屋に怒鳴り込んだ。\n\n「組合員を脅すのはやめろ！」\n\n人事部長「何を言ってるんだ？」\n\n怒りで冷静さを失い、人事部長を突き飛ばしてしまった。\n\n翌日、警察から連絡。暴行容疑で被害届が出された。\n\n組合活動どころか、刑事事件に発展してしまった。\n\n【バッドエンド：暴力沙汰で解雇・刑事事件化】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_dissolution": {
    "text": "会社の圧力が想像以上に激しく、怖くなってしまった。\n\n後輩「もう無理です...家族もあるし、クビになったら困ります」\n同期「俺も...正直、怖い」\n\n「...分かった。組合、解散しよう」\n\n数日後、3人とも会社の「自主退職プログラム」に応募することに。\n\n会社の圧力に屈した。\n\n【バッドエンド：会社の圧力に屈して組合解散】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_split": {
    "text": "「昇進のチャンスなら、受けてもいいよ」\n\n同期「え？本当に？」\n\n「うん、無理に組合に縛る必要はないし」\n\n数日後、同期は組合を脱退し、課長に昇進した。\n\n後輩「僕も...ボーナスの話、断れないです」\n\n組合は分裂し、力を失った。残ったのは俺一人だけ。\n\n【バッドエンド：組合分裂で孤立無援】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_internal_conflict": {
    "text": "「裏切り者！お前ら組合の意義を分かってるのか！」\n\n同期「ちょっと待てよ！俺だって悩んでるんだ！」\n後輩「そんな言い方ないじゃないですか！」\n\n感情的な対立がエスカレートし、組合内で大きな亀裂が生じた。\n\nメンバー同士の信頼関係が崩壊し、組合活動は機能不全に。\n\n結局、内部対立で組合は崩壊した。\n\n【バッドエンド：内部対立で組合崩壊】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "weak_union_settlement": {
    "text": "「この金額で合意します...」\n\n弁護士「え？もう少し粘れば全額取れますよ」\n\n「いえ、もうこれでいいです。疲れました」\n\n妥協した和解で、組合の威信は失墜。\n\n他の社員たちからも「結局その程度か」と失望される。\n\n組合は名ばかりの存在となり、会社の労働環境は何も変わらなかった。\n\n【バッドエンド：不利な和解で組合の威信失墜】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "evidence_backfire": {
    "text": "「録音があります！聞いてください！」と交渉の冒頭で切り札を出してしまった。\n\n会社側弁護士「...なるほど。無断録音ですね」\n\n「え？」\n\n「労働組合法の正当な組合活動の範囲を超えた、違法な盗聴行為と見なすこともできます」\n\n逆に会社側に法的攻撃の材料を与えてしまった。\n\n証拠のタイミングを誤り、交渉は決裂した。\n\n【バッドエンド：証拠提示のタイミングミスで逆効果】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "premature_expansion": {
    "text": "勢いに乗って、全社に一気に組合拡大を呼びかけた。\n\n「みんな！労働組合に入ろう！」\n\n管理職たちが一斉に反発。会社は組合潰しの専門コンサルタントを雇い、組織的な対抗策を開始。\n\n準備不足のまま拡大した組合は、会社の反撃に対応できず崩壊。\n\n拙速な拡大が命取りとなった。\n\n【バッドエンド：拙速な拡大で管理職の反撃】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "small_union_success": {
    "text": "3人だけの小さな組合のままで満足することにした。\n\n「俺たちは残業代をもらえたし、これでいいか」\n\n他の部署の労働環境は何も変わらないまま。\n\n後輩が過労で倒れたという噂も聞こえてくるが、もう関わらないことにした。\n\n「結局、自分たちだけ助かればいいのか...」\n\n心のどこかで罪悪感を感じながら、毎日を過ごしている。\n\n【バッドエンド：小さな成功に満足して全社改革を放棄】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },
};
