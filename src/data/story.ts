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
    "text": "「なんですか」\n\n渋々部長の元へ行く。どうせいつもの無茶振りだ。\n\n自分はいつも遅れてくるくせに、社員の遅刻は許さない。出社したと思ったら、すぐ煙草休憩。仕事をしていないのに、部長職でいばり散らかしている。こんなんだから、この会社は良くならないんだよ。\n\n「夏の忘年会の準備、手伝ってやれ。あと、お前まだ書類提出してないぞ」\n\n夏の忘年会。何度聞いても、意味が分からない。\n\n「それから、これ。今日中にまとめろ」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「これ」を見る", "next": "receive_document_task" },
      { "text": "「自分の仕事が、まだ終わっていません」", "next": "refuse_boss_task" }
    ]
  },

  "talk_to_boss_ignore": {
    "text": "「すみません、冗談です」\n\n頭を下げた。1時間以上も休憩していたのは、向こうなのに。\n\n「冗談ね。まあいい。ちょうどよかった」\n\n部長がニヤリと笑う。この笑顔を見るたびに、嫌な予感しかしない。\n\n「暇そうだから、これ。今日中にまとめろ」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "「これ」を見る", "next": "receive_document_task" },
      { "text": "「暇ではないです」", "next": "refuse_boss_task" }
    ]
  },

  "receive_document_task": {
    "text": "「……えっ」\n\n渡されたのは大量の資料。もう既に14時。定時まで後3時間だ。一人で作業したらどれくらい時間がかかってしまうか。\n\nそもそも他に暇そうな奴がいるのに、なんで既に仕事をしている人に依頼するんだ。おかしいだろ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「わかりました……」", "next": "accept_task_reluctantly" },
      { "text": "「なぜ今日中なんですか？」", "next": "ask_boss_why" },
      { "text": "「無理です」", "next": "refuse_boss_task" }
    ]
  },

  "ask_boss_why": {
    "text": "「なぜ今日中なんですか？」\n\n「俺が今日中って言ったら、今日中なんだよ」\n\n理由になっていない。\n\n「みんな忙しいんだ。お前だけだぞ、そんなこと言うの」\n\n部長の後ろで、暇そうな先輩社員がスマホを見ている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "「……わかりました」", "next": "accept_task_reluctantly" },
      { "text": "「やっぱり無理です」", "next": "refuse_boss_task" }
    ]
  },

  "refuse_boss_task": {
    "text": "部長の顔から、笑いが消えた。\n\n「……ふーん。お前、そういうスタンスなんだ」\n\n短く返されただけだったが、空気が凍るのが分かった。\n\n翌週から、部長の態度はあからさまに変わった。\n\n大事な会議には呼ばれない。評価面談では「協調性に欠ける」と書かれる。誰でもできる雑用ばかり押し付けられ、本来の仕事からは外された。同期も、部長を恐れて目を合わせなくなった。\n\n一度、逆らっただけで、これだ。\n\n家に帰ってから、日付と、されたことを手帳に書いた。書いてみると、思っていたより多かった。\n\n最後の行に、残業代110円、と書き足す。\n\nおかしいのは、俺じゃない。文字にすると、それが分かった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "手帳を持って、弁護士に相談する", "next": "consult_lawyer_first" },
      { "text": "一人では勝てない。労働組合の作り方を調べる", "next": "research_union" },
      { "text": "労働基準監督署に相談する", "next": "labor_inspection" }
    ]
  },

  "accept_task_reluctantly": {
    "text": "自分に拒否権などあるわけがない。仕事を引き受けるしかなかった。\n\nその場を去ろうとすると、部長が後ろから声を掛けてくる。\n\n「お前今年で何歳だっけ」\n\n「……25歳っす」\n\n「あ〜そうなのか。お前もそんな若くないんだなw」\n\nはっ？ 40後半のおじさんに言われたくないんだが。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "よし殴ろう", "next": "punch_boss" },
      { "text": "適当に笑って誤魔化す", "next": "laugh_off_and_work" },
      { "text": "無視して仕事に戻る", "next": "ignore_age_remark" }
    ]
  },

  "laugh_off_and_work": {
    "text": "「ははは……そうですね」\n\n適当に笑って誤魔化す。何か言い返したところで、ろくな目に合わないことはわかっている。\n\n「じゃあお前ちゃんとやれよ？」\n\nそう言い残して、部長はまた部屋を出ていく。何度目の煙草休憩だよ。お前がやれよ。\n\n喉まで出かかった言葉を押さえ付けて、書類を自分の机に運んだ。一人で終わりそうもない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "後輩の手も借りよう", "next": "ask_junior_for_help" },
      { "text": "同期の手も借りよう", "next": "ask_colleague_for_help" },
      { "text": "けど、一人でやるしかない", "next": "work_alone_suffer" }
    ]
  },

  "ignore_age_remark": {
    "text": "聞こえなかったことにして、書類を自分の机に運んだ。\n\n「うわ、無視かよ。感じ悪いなあ」\n\n部屋中に聞こえる声だった。同期が、気まずそうに目をそらす。\n\n資料は、どう見ても一人で終わる量ではない。でも、今の空気で同期に頼むのは気が引けた。\n\n後輩だけが、心配そうにこちらを見ている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "後輩の手を借りよう", "next": "ask_junior_for_help" },
      { "text": "誰も巻き込めない。一人でやろう", "next": "work_alone_suffer" }
    ]
  },

  "ask_junior_for_help": {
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
    "text": "「ちょっと、手伝ってくれないか？ この量は一人じゃ無理だ」\n\n同期は自分の仕事の手を止めて、こちらの資料を見た。\n\n「……またかよ、部長の無茶振り」\n\nそう言いながら、束を半分持っていく。後輩も寄ってきた。\n\n「俺もやりますよ」\n\n一人じゃないと思うだけで、少し気が楽になった。ただ、これで三人とも、今日は帰れない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "三人で仕上げる", "next": "work_with_junior" },
      { "text": "やっぱり二人には帰ってもらう", "next": "work_alone_suffer" }
    ]
  },

  "work_with_junior": {
    "text": "「できました……」\n\n結局0時前までかかって、部長に資料を提出する。\n\n「おお、やるじゃないか」\n\n部長が褒めるが、全く嬉しくない。残っているのは、もう俺と後輩だけだ。\n\nやっと終わった。これで帰れる。終電に間に合うかな……。そう考えていた時、驚くような言葉が部長から飛び出た。\n\n「よし。明日休みだし飲み行くか」\n\n……はっ？",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "断固として断る", "next": "refuse_boss_task" },
      { "text": "仕方なく付き合う", "next": "attend_drinking_with_boss" },
      { "text": "「30分だけなら」と条件をつける", "next": "thirty_minutes_condition" }
    ]
  },

  "attend_drinking_with_boss": {
    "text": "ここで断ったら面倒なことになる。俺は後輩と共に、渋々飲み会へ付き合った。\n\n昔の武勇伝をご機嫌に語られた後、なぜか入る説教タイム。\n\n「もっとお前頑張れよな〜。今日だってもっと早くできただろ」\n\n「俺の若い頃なんてもっと……」\n\nなんで俺は、夜遅くまで一生懸命働いた後、部長に説教をされないといけないのだろう。\n\n隣で後輩が、注がれた酒を無理に飲み干した。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "反論する", "next": "refuse_boss_task" },
      { "text": "黙って聞く", "next": "listen_silently_to_lecture" },
      { "text": "席を立つ", "next": "mental_breakdown" }
    ]
  },

  "listen_silently_to_lecture": {
    "text": "結局黙って聞き、空が明るくなる少し前に解散になった。部長は繁華街に消えていった。とっくに電車がないため、後輩と一緒に歩いて帰ることにした。\n\n「先輩、今日もお疲れ様でした」\n\n「お疲れ様。君も遅くまで付き合わせてごめんな」\n\n本当は心の中はボロボロだけど、後輩の前では先輩らしくいないと。\n\n「この会社、けっこう大変ですよね……」\n\n「まあ、どこの会社も大変だよ。君は真面目だから大丈夫」\n\n本当は俺も限界なんだけど、後輩を不安にさせたくない。\n\n分かれ道まで来て、後輩が足を止めた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「お互い頑張ろうな」", "next": "parting_and_cry_then_jobhunt" },
      { "text": "「こんな会社もう嫌だ」", "next": "tell_junior_the_truth" },
      { "text": "「いや、こんな会社辞めた方がいいよ」", "next": "tell_junior_to_quit" }
    ]
  },

  "tell_junior_the_truth": {
    "text": "「……え？」\n\n「こんな会社、もう嫌だ」\n\n言うつもりはなかった。先輩らしくいるはずだったのに、一度こぼれたら止まらなかった。部長のこと。土曜出勤のこと。残業代が110円だったこと。\n\n後輩は、黙って聞いていた。\n\n「俺も、110円でした」\n\nそれから、少しだけ笑った。\n\n「先輩も、嫌だったんですね。俺だけかと思ってました」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「一緒に転職活動しようか」", "next": "job_hunt_together" },
      { "text": "「二人で、労基に相談してみるか」", "next": "labor_inspection" }
    ]
  },

  "tell_junior_to_quit": {
    "text": "「いや、こんな会社辞めた方がいいよ」\n\n後輩は、驚いた顔をした。それから、まっすぐ俺を見た。\n\n「先輩は、辞めないんですか」\n\nすぐには答えられなかった。\n\n人には言えるのに、自分のことになると、何ひとつ決めていなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「……俺も、辞めるよ」", "next": "job_hunt_together" },
      { "text": "「俺はいいんだよ」と笑う", "next": "health_breakdown" }
    ]
  },

  "parting_and_cry_then_jobhunt": {
    "text": "「お互い頑張ろうな」\n\n「はい。先輩も」\n\n後輩は小さく頭を下げて、歩いていった。\n\n後輩が角を曲がって見えなくなった。\n\nその瞬間、俺は泣き崩れた。\n\nずっと、限界だったのだ。頑張ろうなんて、いちばん自分に言ってはいけない言葉だった。\n\nこの会社に居続けたら、きっと壊れていた。\n\n季節が変わる頃、俺は新しい会社にいた。退職届を出したときの部長の顔は、自分の記憶から消してしまった。\n\n初出勤の朝、携帯に後輩からメッセージが届いた。\n\n「俺も、次が決まりました」\n\n朝日が眩しい。深く息を吸った。新しい人生の始まりだ。\n\n【グッドエンド：転職成功で新たな人生へ】",
    "background": "/images/bg/beach.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": []
  },

  "work_alone_suffer": {
    "text": "一人で黙々と作業した。\n\n17時になった瞬間、いつもの数人が帰っていく。20時を過ぎて、最後の一人も帰った。0時を過ぎても終わらない。1時を過ぎても、まだある。\n\nこんなことをやっていて、何の意味があるのだろう。\n\n昼前になって、ようやく出社してきた部長に資料を渡した。\n\n「ああ、これな。急ぎじゃなくなったわ」\n\n部長はそのまま、煙草休憩に出ていった。\n\n怒りはわいてこなかった。何も感じない。次の日も、その次の日も。\n\n心が、折れていた。\n\n【バッドエンド：過労で限界に達する】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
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
    "text": "ここは片田舎のとある会社。8時出社で20時退社がデフォルト。定時は17時。どうしようもない上司と訳のわからない人しかいない、変人の巣窟。給料は安く、残業時間は多い。なのに売上は伸びていないらしい。\n\n同期が囁く。「今週土曜日も出勤だけど、そんな売上ないのに、何のために出社してるんだろうなあ」\n\n本当にそうだ。こんな会社、辞めてやりたい。",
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
    "text": "「専務に相談〜？ あいつ何もしてくれないだろ。部長の言うがままじゃん」\n\nそう言って、同期は鼻で笑った。役職は専務のほうが上のはずだが、部長には強く出られないらしい。\n\n「将来あいつが社長になるだろうけど、何も変わらないどころか悪化しそうだよなあ」\n\n上に言っても無駄。同期の顔には、そう書いてあった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「社内改革するしかないのか」", "next": "union_route" },
      { "text": "「やっぱり転職しかないかあ」", "next": "consider_job_change" },
      { "text": "「労基に相談してみるか」", "next": "labor_inspection" }
    ]
  },

  "awkward_smile": {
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
    "text": "「えらく長い休憩でしたね」\n\n思わず口から出てしまった。出ていったのは、1時間以上前だ。\n\n「……なんだそれは？」\n\n低い声で聞き返される。周りの手が止まった。同期は画面を見たまま、動かない。\n\n言い過ぎた。部長の機嫌を損ねたら、後が怖い。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "「すみません、冗談です」と謝る", "next": "talk_to_boss_ignore" },
      { "text": "そのまま逃げる", "next": "run_away_quickly" }
    ]
  },

  "run_away_quickly": {
    "text": "「待てよ！」\n\n背中で怒鳴り声を聞きながら、鞄をつかんで外に出た。仕事は机に広げたままだ。\n\n翌朝、人事部から呼び出された。\n\n「昨日の件は、職場放棄です。来月から給料を下げます。ここに署名を」\n\n「……理由を、聞いてもらえませんか」\n\n「理由なら、部長から聞いています」\n\n部長は1時間休憩しても、何も言われないのに。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "署名せずに、弁護士を探す", "next": "consult_lawyer_first" },
      { "text": "署名して、転職活動を始める", "next": "job_hunt_start" },
      { "text": "署名して、部長の下で働き続ける", "next": "mental_breakdown" }
    ]
  },

  "leave_on_time": {
    "text": "17時。いつもの数人が、当たり前のように席を立つ。\n\nあの人たちは絶対に定時で帰る。部長も、それには何も言わない。\n\nそれなら、俺が帰ってもいいはずだ。パソコンを閉じて鞄を持った。\n\n「おい、お前は帰るのか」\n\n煙草の匂いと一緒に、声が飛んできた。なんで俺だけなんだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「お先に失礼します」と言って帰る", "next": "leave_confidently" },
      { "text": "気が引けて、席に戻る", "next": "eat_overtime_bread" }
    ]
  },

  "leave_confidently": {
    "text": "部長が後ろで何か言っていたが、聞こえないことにした。\n\n外は、まだ明るかった。明るいうちに会社を出たのは、いつ以来だろう。\n\nベンチに座って、今日もらった給与明細を開いた。\n\n残業代、110円。\n\n見間違いかと思って、もう一度見た。毎日3時間は残業している。土曜だって出ている。それで、110円。\n\nこれが普通なわけがない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "明細を持って、労働基準監督署に相談する", "next": "labor_inspection" },
      { "text": "このまま転職活動を始める", "next": "job_hunt_start" },
      { "text": "残してきた仕事が気になって、会社に戻る", "next": "eat_overtime_bread" }
    ]
  },

  "eat_overtime_bread": {
    "text": "コンビニで買った残業パンを食べながら、黙々と仕事を続ける。\n\n窓の外はもう真っ暗だ。オフィスの蛍光灯だけが白々しく光っている。時計は22時を回っていた。\n\nパンは150円。今月の明細に載っていた残業代は、110円だった。\n\n残業代では、残業中に食べるパンも買えない。\n\n隣で同期が、同じパンをかじっている。もう、誰も笑わない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "23時まで続ける", "next": "taxi_home" },
      { "text": "同期に愚痴をこぼす", "next": "complain_to_colleague" }
    ]
  },

  "taxi_home": {
    "text": "終電がなくなった。タクシーで帰るしかない。もちろん自腹だ。\n\nメーターが上がっていく。110円の残業代が、もう何十回分も消えた。\n\n働けば働くほど、金が減っていく。\n\n車窓の街の灯りが、ぼやけて見えた。疲れているんだな。明日も、8時出社だ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "今夜のうちに、転職サイトに登録する", "next": "job_hunt_start" },
      { "text": "会社と話し合う方法を調べる", "next": "research_union" },
      { "text": "考えるのをやめて、目を閉じる", "next": "procrastinate" }
    ]
  },

  "complain_to_colleague": {
    "text": "「部長、本当にひどいよな」\n\n「自分は1時間も煙草吸ってるくせにな」\n\n給湯室で、同期が声をひそめる。\n\n「しかも、今年はボーナスカットらしいぞ。赤字だからって」\n\n「じゃあ、この土曜出勤は何なんだよ」\n\n同期は答えなかった。いつもなら軽口で返してくるのに。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「一緒に転職活動しないか」", "next": "joint_job_hunting" },
      { "text": "「会社のほうを変えられないかな」", "next": "union_route" },
      { "text": "何も言わず、一人で転職活動を始める", "next": "job_hunt_start" }
    ]
  },

  "joint_job_hunting": {
    "text": "同期と一緒に、転職活動を始めることにした。\n\n「お互い情報共有しような」\n\n「おう」\n\n求人は見つかる。でも、面接は平日の昼間だ。土曜は出勤で、日曜は二人とも寝て終わった。\n\n「これ、いつ受けに行くんだよ」\n\n同期が笑った。その週のうちに、同期は求人を送ってこなくなった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "自分だけでも続ける", "next": "job_hunt_start" },
      { "text": "先に、休みが取れる会社に変えられないか調べる", "next": "research_union" },
      { "text": "自分も、また今度にする", "next": "procrastinate" }
    ]
  },

  "procrastinate": {
    "text": "履歴書を書いて、休みを取って、面接に行って。考えただけで疲れる。\n\nまた今度でいいや。\n\n次の日も、残業だった。17時に席を立つのは、いつもの数人だけだ。\n\n「お前ら、今週も土曜出勤な」\n\n部長が、煙草を手に通り過ぎていく。同期と目が合って、二人とも何も言わなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "残業は当たり前だと思うことにする", "next": "accept_overtime_daily" },
      { "text": "やっぱり、転職活動を始める", "next": "job_hunt_start" },
      { "text": "「労働組合とか、ないのかなあ」と同期に言ってみる", "next": "union_route" }
    ]
  },

  "accept_overtime_daily": {
    "text": "残業は当たり前。そう思うことにしたら、少し楽になった。\n\n毎晩23時まで仕事。夕食は残業パン。土日も気が休まらず、月曜の朝にはまた憂鬱が押し寄せる。\n\nそうして、半年が過ぎた。\n\n肩が凝る。頭痛も毎日だ。健康診断の結果には「要精密検査」とあった。\n\n病院は平日しか開いていない。休みたいと言えば、部長が何と言うかは分かっている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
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
    "text": "カッとなって、拳を振り上げた。思いっきり殴りつける。\n\n嫌な音と共に、部長が崩れ落ちた。\n\n「おい、何やってんだお前！」\n\n即座に人事部に連れて行かれ、懲戒解雇が決まった。履歴に傷がついてしまった。\n\n「あー、やっちまった……」\n\nそう言いつつ、心は穏やかだった。\n\nもう二度と、あの会社に行かなくていいから。\n\n【バッドエンド：衝動的暴行で人生破綻】",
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
    "text": "「有休？ 理由は」\n\n「私用です」\n\n「私用ってなんだよ。デートか？w」\n\n部長は申請書を、煙草の箱の下に敷いた。\n\n「みんな休んでないんだぞ。新人だって一日も休んでない。お前が休んだ分は、誰がやるんだろうな」\n\n離れた席で、後輩の肩が小さく動いた。\n\nあんたの煙草休憩の分は、誰がやってるんだろうな。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "「それでも、休みます」", "next": "first_interview" },
      { "text": "「……やっぱり、いいです」", "next": "job_hunt_in_secret" },
      { "text": "「面接に行くんです」と、正直に話す", "next": "boss_finds_out" }
    ]
  },

  "job_hunt_in_secret": {
    "text": "23時に会社を出て、帰ってから書類を書く。3時に送信して、6時半に起きる。\n\n届くのは「慎重に選考を重ねた結果」で始まるメールばかりだった。18通目で、数えるのをやめた。\n\nある朝、駅のホームのベンチに、後輩が座っていた。\n\n電車が来て、扉が開いて、閉まった。後輩は立ち上がらなかった。\n\n「おい、乗らないのか」\n\n「あ、先輩。大丈夫っす。次のに乗るんで」\n\nその言い方で分かった。もう何本も、見送っている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "隣に座って、後輩の話を聞く", "next": "junior_confession" },
      { "text": "今は自分のことに集中し、本命の一社に絞る", "next": "first_interview" },
      { "text": "眠る時間を削って、応募の数を増やす", "next": "job_search_burnout" }
    ]
  },

  "agent_meeting": {
    "text": "エージェントの担当者は、よく笑う人だった。\n\n「お客様なら、来週にも決まりますよ」\n\n画面に出た求人は、今より月給が6万円高い。小さな字で、固定残業代80時間分を含む、とある。\n\n「皆さん、ここは気にされないです」\n\n来週。その言葉が、頭の中で何度も鳴った。来週には、あの部屋に行かなくてよくなる。\n\n「早い者勝ちなので、今日お返事をいただけると」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "その会社に応募してもらう", "next": "quick_offer" },
      { "text": "譲れない条件を紙に書き、別の会社を探す", "next": "first_interview" }
    ]
  },

  "first_interview": {
    "text": "平日の昼間に、会社の外にいる。それだけで、悪いことをしている気がした。\n\n面接の部屋は静かだった。向かいに座った二人は、書類を丁寧に読んでから顔を上げた。\n\n「今の会社を辞めたい理由を、教えてください」\n\n用意してきた答えがある。成長できる環境で、新しいことに挑戦したい。何度も練習した。\n\nけれど鞄の中には、残業代110円の明細が入っている。本当の理由は、そっちだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "練習したとおりに答える", "next": "interview_rehearsed" },
      { "text": "鞄から、明細を取り出す", "next": "interview_honest" }
    ]
  },

  "interview_rehearsed": {
    "text": "「……新しいことに、挑戦したいと思いました」\n\n噛まずに言えた。それなのに、面接官は少し困ったように笑った。\n\n「うちの仕事は、今の会社とあまり変わりませんよ。それでも、ですか」\n\n言葉に詰まった。\n\n「もしよければ、本当のところを聞かせてください」\n\n責める口調ではなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "鞄から、明細を取り出す", "next": "interview_honest" },
      { "text": "「それだけです」と言い張る", "next": "interview_rejected" }
    ]
  },

  "interview_rejected": {
    "text": "不採用のメールは、次の日に届いた。\n\n会社の悪口を言わなかった。正しく答えたはずだった。でも、本当のことは何も言わなかった。\n\n「おい、昨日はゆっくり休めたか？」部長が、煙草の匂いをさせて通り過ぎる。「その分、今日は残れよ」\n\n机の下で、携帯が震えた。前に登録だけしていた、別の会社からだった。\n\n「面接なしでも大丈夫です。人が足りないので、すぐ来てほしいんです」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "話を聞いてみる", "next": "quick_offer" },
      { "text": "もう疲れた。応募をやめる", "next": "job_search_burnout" }
    ]
  },

  "quick_offer": {
    "text": "話は、驚くほど早く進んだ。\n\n「内定です。ぜひ来週から。書類はあとで構いませんので」\n\nやっと終わる。膝から力が抜けた。\n\nそれなのに、引っかかる。労働時間を尋ねると、担当者は笑った。「うちは家族みたいな会社なんで、細かいことは入ってから」\n\nその夜、会社の前を通ってみた。22時を過ぎて、窓には全部、明かりがついていた。\n\n見なかったことにもできる。ここより悪い会社なんて、あるわけがないのだから。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "承諾する", "next": "another_black_company" },
      { "text": "働く条件を、書面で出してほしいと頼む", "next": "offer_withdrawn" }
    ]
  },

  "offer_withdrawn": {
    "text": "「そこまで細かい方だと、うちには合わないかもしれませんね」\n\n内定は、その日のうちになくなった。\n\nまた最初からだ。会社を休む言い訳も、もう残っていない。「お前もそんな若くないんだな」。部長の声が、頭の中で笑う。\n\n危ない会社に入らずに済んだのだ。そう思おうとした。\n\n受信箱には、もう一社、面接の案内が残っている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "次の面接では、本当のことを話す", "next": "interview_honest" },
      { "text": "案内のメールを、消す", "next": "job_search_burnout" }
    ]
  },

  "interview_honest": {
    "text": "「これが、今の会社の残業代です」\n\n明細を机に置いた。声が震えて、最後のほうは言葉にならなかった。\n\n面接官の一人が、長いこと数字を見ていた。\n\n「うちも、立派な会社ではないんです」と、その人は言った。「5年前に、一人倒れました。それから変えました。全部ではないけれど」\n\n見せてくれたのは、去年の残業時間の一覧だった。いい数字ばかりではなかった。隠していないことだけが分かった。\n\n3日後、内定の通知と、働く条件の書かれた書面が届いた。給料は、今とほとんど変わらない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "受けると返事をして、退職届を書く", "next": "resignation_day" },
      { "text": "同期と後輩の顔が浮かび、返事を待ってもらう", "next": "offer_hesitation" }
    ]
  },

  "offer_hesitation": {
    "text": "返事の期限は、1週間。\n\n3日目の夕方、部長に会議室へ呼ばれた。どこかで聞きつけたらしい。\n\n「来月から、お前を主任にしてやるよ」\n\n「……はっ？」\n\n「25で主任だぞ。早いほうだろ。お前が上に立てば、新人の仕事も減らしてやれるんじゃないか」\n\nいつも後輩に雑用を押し付けているのは、誰だよ。\n\nそう思ったのに、すぐには断れなかった。俺が残れば、二人を守れるのかもしれない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "主任になって、二人を守る", "next": "promised_raise" },
      { "text": "「いえ、辞めます」と、退職届を書く", "next": "resignation_day" }
    ]
  },

  "boss_finds_out": {
    "text": "「面接〜？」\n\n部長は、部屋中に聞こえる声で笑った。\n\n「お前、25だろ。そんな若くないぞ。どこも取らないってw」\n\nそれから、急に声を低くした。\n\n「この業界は狭いからな。俺が電話を一本かけたら、終わりだぞ」\n\n誰も顔を上げない。同期だけが、机の下で携帯をこちらに向けていた。\n\n録音している。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "「すみませんでした」と謝る", "next": "job_search_burnout" },
      { "text": "「面接には行きます」と告げる", "next": "first_interview" },
      { "text": "同期の録音を持って、弁護士を探す", "next": "consult_lawyer_first" }
    ]
  },

  "junior_confession": {
    "text": "また一本、電車が出ていった。始業まで、あと30分。\n\n「入ってすぐの頃、先輩が言ってくれたじゃないですか。そのうち慣れるよって」\n\n覚えていなかった。\n\n「だから、慣れないのは、俺の要領が悪いからだと思ってました」\n\n後輩は笑おうとして、やめた。\n\n「先輩は、慣れましたか」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「慣れてない。一緒に転職活動しようか」", "next": "job_hunt_together" },
      { "text": "「大丈夫。そのうち慣れるよ」", "next": "told_junior_to_endure" }
    ]
  },

  "job_hunt_together": {
    "text": "日曜の昼、ファミレスで、後輩と履歴書を見せ合うようになった。\n\n「長所、忍耐力って書いたんですけど」\n\n「やめとけ。ろくなことに使われない」\n\n後輩が声を出して笑うのを、初めて聞いた。\n\nひと月後、二人の面接が同じ日に決まった。\n\nその日の朝、部長が煙草を手に言った。「今日中の資料があるから、お前ら二人残れ。朝までには終わるだろ」\n\n後輩が、机の下で面接の案内を折りたたむのが見えた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「俺が二人分やります」と手を挙げる", "next": "covered_for_junior" },
      { "text": "「二人とも、面接があります」と言う", "next": "stand_up_together" }
    ]
  },

  "stand_up_together": {
    "text": "「面接〜？ 二人そろって？」\n\n部長は笑った。誰かが一緒に笑うのを待っているような間があった。誰も笑わなかった。\n\n「いいのか、お前。先輩に流されて。後悔するぞ」\n\nいつもなら「は、はい」と答えるはずだった。\n\n後輩は、立ち上がった。\n\n「行ってきます」\n\n声は震えていた。でも、鞄を持つ手は止まらなかった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "自分も鞄を持ち、面接に向かう", "next": "first_interview" },
      { "text": "後輩だけを行かせて、自分は残る", "next": "covered_for_junior" }
    ]
  },

  "covered_for_junior": {
    "text": "後輩を送り出し、自分の面接は、次の日の昼に延ばしてもらった。\n\n一人になったフロアで、二人分の仕事をした。始発の頃、メッセージが届いた。\n\n「面接、うまく話せませんでした。でも、行けてよかったです。次は俺が代わります」\n\n画面を何度も読み返した。\n\n昼から、俺の面接だ。昨日の朝から眠っていない。目の奥が熱く、床が少し傾いて見える。\n\n遅れて出社してきた部長が、俺の机に新しい束を置いた。\n\n「お前、やればできるじゃん。今日もできるよな」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "束をそのままにして、面接へ向かう", "next": "interview_honest" },
      { "text": "これだけ終わらせてから、と椅子に座り直す", "next": "health_breakdown" }
    ]
  },

  "resignation_day": {
    "text": "「なんだこれは」\n\n部長は、退職届に触ろうともしなかった。\n\n「お前が抜けたら、誰が困ると思ってんだ。同期か？ 新人か？」\n\nずるい言い方だと思った。ずるいのに、足が動かない。\n\n雇用の期間が決まっていなければ、申し入れから2週間で辞められる。民法にそう書いてある。何度も読んで、覚えた。\n\n「受け取らないからな。あと、夏の忘年会の準備、終わってないぞ」\n\nそれだけ言って、部長は煙草休憩に出ていった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "退職届を机に置き、最後の日まで働く", "next": "walk_home_last_day" },
      { "text": "「後任が決まるまでなら」と言ってしまう", "next": "resignation_dragged" }
    ]
  },

  "job_search_burnout": {
    "text": "応募した会社の数は、もう覚えていない。\n\n最後に届いた不採用のメールを読んで、何も感じなかった。悲しくも、悔しくもない。便利になったものだと思った。\n\n転職サイトから、毎朝メールが届く。「あなたにぴったりの求人があります」\n\n配信を止めるボタンを押した。携帯が静かになった。\n\n「だから言ったろ。お前もそんな若くないんだって」\n\n部長が笑う。「ははは……そうですね」と、俺も笑った。\n\n誰かに負けたわけではない。ただ、自分をかばう力が残っていなかった。\n\n次の給料日、明細を開けずに引き出しへ入れた。もう、おかしいとは思わなかった。\n\n【バッドエンド：もう、おかしいと思わない】",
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
    "text": "主任の手当は、月に5千円だった。代わりに、残業代の欄が明細から消えた。110円さえ、なくなった。\n\n「主任なんだから当たり前だろ。会社、赤字なんだぞ」\n\n最初の仕事は、後輩に残業を頼むことだった。\n\n「悪いけど、今日も残れるか」\n\n「……勿論っすよ」\n\n守るために残ったはずの場所で、俺は毎晩それを言わせている。「お前もそんな若くないんだから」と言いかけて、口を押さえた。\n\nある朝、後輩の席は空いていた。人事部長が、書類を一枚持ってきた。\n\n「先月の、彼の勤務時間です。ここに、主任の印を」\n\n実際より、80時間少ない数字が並んでいた。\n\n【バッドエンド：守るために残った席で】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "walk_home_last_day": {
    "text": "2週間後、最後の日。後輩と一緒に、歩いて帰った。\n\n受け取らないと言った退職届のことを、部長はもう何も言わなくなっていた。\n\n「先輩がいなくなると、さびしいっす」\n\n「お前なら大丈夫だよ」\n\n本当は、置いていくようで苦しかった。でも、後輩の前では先輩らしくいないと。\n\n分かれ道まで来て、後輩が足を止めた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「お互い頑張ろうな」", "next": "parting_and_cry_then_jobhunt" },
      { "text": "何も言えずに、背を向ける", "next": "left_junior_behind" }
    ]
  },

  "resignation_dragged": {
    "text": "後任は、ひと月たっても決まらなかった。\n\n「募集はかけてる」と部長は言う。求人を探してみたが、うちの会社の名前はどこにもなかった。\n\n入社の日を、一度延ばしてもらった。二度目を頼んだとき、電話の向こうの人は、しばらく黙ってから言った。\n\n「お待ちしたかったのですが」\n\n責める声ではなかった。それがこたえた。\n\n引き出しの中で、退職届の角が丸くなっていく。日付のところだけ、三度書き直した跡がある。\n\nいい人だと思われたかった。それだけのことに、出口をひとつ使ってしまった。\n\n【バッドエンド：日付を書き直した退職届】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "left_junior_behind": {
    "text": "そのまま、振り返らずに帰った。会社を辞めたのは、正しい判断だったと今でも思う。\n\n新しい会社では、残業をすれば、その分の金が出る。よく眠れるようになった。\n\n同期から電話が来たのは、3か月後だった。\n\n「あいつ、倒れた」\n\n後輩のことだと、すぐに分かった。\n\n命に別状はない。もう会社には戻らないらしい。\n\n「あいつさ、お前が辞めた日、聞いてきたんだ。俺、何かしましたかって」\n\n電話を切ったあと、台所で、鍋が吹きこぼれていた。\n\nあの分かれ道で、後輩は何か言いたそうだった。気づいていたのに、背を向けた。\n\n俺は逃げ切った。それは嘘ではない。\n\n【バッドエンド：逃げ切った、ひとりで】",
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
    "text": "労働基準監督署の窓口は、思っていたより静かだった。\n\n向かいに座った職員は、給与明細の「残業代 110円」を見て、もう一度見た。\n\n「残業は、月にどのくらいですか」\n\n「平日は20時か23時までで、土曜も出ています。80時間は超えていると思います」\n\n「残業には、2割5分以上の割増賃金が必要です。これは、話を聞かせてもらう必要がありますね」\n\n責められているわけではないのに、泣きそうになった。\n\n「働いた時間が分かるものは、ありますか」\n\n答えられなかった。働いた証拠を残そうなんて、考えたこともなかった。",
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
    "text": "「労働組合とか、ないのかなあ」\n\n「うちにはないだろ、そんなの」同期は声を落とした。\n\n「ないなら、作れないのかな」\n\n言ってから、自分で驚いた。愚痴のつもりだったのに、少しだけ本気の声が出た。\n\n同期は部長の席をちらりと見て、声をさらに小さくした。\n\n「作った次の日に、俺たちの席が残ってると思うか」\n\n思わない。だから今まで、誰も言わなかったのだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "それでも、作り方を調べてみる", "next": "research_union" },
      { "text": "会社を変えるより、自分が移る道を選ぶ", "next": "job_hunt_start" },
      { "text": "まず、外の窓口である労基署に聞きに行く", "next": "labor_inspection" }
    ]
  },

  "research_union": {
    "text": "組合は、特別な人でなくても作れるらしい。\n\n会社は、組合との話し合いを、正当な理由なく断れない。組合に入ったことを理由に、辞めさせることもできない。\n\n画面の文字を、同期と並んで読んだ。\n\n「書いてあることと、うちの会社がやることは、別だけどな」\n\n同期の言うとおりだった。守ってくれる決まりがあっても、最初の一歩を踏み出すのは、俺たちだ。\n\n部長の足音がして、画面を閉じた。",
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
