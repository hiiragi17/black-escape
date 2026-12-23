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
    "text": "組合は、二人いれば作れる。役所への届け出もいらない。\n\n会社は、組合との話し合いを、正当な理由なく断れない。組合に入ったことを理由に、辞めさせることもできない。\n\n画面の文字を、同期と並んで読んだ。\n\n「書いてあることと、うちの会社がやることは、別だけどな」\n\n同期の言うとおりだった。守ってくれる決まりがあっても、最初の一歩を踏み出すのは、俺たちだ。\n\n部長の足音がして、画面を閉じた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "信頼できる人に、声をかける", "next": "union_member_recruitment" },
      { "text": "巻き込む怖さが勝ち、一人で会社を出る準備をする", "next": "job_hunt_start" },
      { "text": "労基署で、会社のしていることを確かめる", "next": "labor_inspection" }
    ]
  },

  "union_member_recruitment": {
    "text": "給湯室で、同期と後輩に話した。\n\n「組合を作りたい。一緒にやってくれないか」\n\n「勿論っすよ。俺に出来ることなら」\n\n後輩は、いつもと同じ返事をした。意味を分かっているのか、不安になるくらい早かった。\n\n同期は、しばらく黙っていた。\n\n「部長の耳に入ったら、終わりだぞ」\n\n「分かってる」\n\n「……まあ、もう終わってるようなもんか。この会社」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "まず、この三人だけで始める", "next": "union_preparation_meeting" },
      { "text": "三人では心細い。会社中に声をかける", "next": "union_info_leak" },
      { "text": "やっぱり二人は巻き込めない。一人でやる", "next": "union_solo_failure" }
    ]
  },

  "union_preparation_meeting": {
    "text": "日曜の昼、ファミレスに三人で集まった。本当なら、寝ていたい時間だ。\n\n「組合って、作ったら何ができるんですか」\n\n「会社と話し合いができる。残業代のこととか、土曜出勤のこととか」\n\n「今だって話せるだろ。聞いてもらえないだけで」\n\n同期の言葉に、少し笑った。そのとおりだ。\n\n三人とも、法律のことはほとんど知らない。何から始めればいいのだろう。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "組合の作り方を、きちんと勉強する", "next": "union_registration_process" },
      { "text": "勉強は後回しにして、明日すぐ会社に言う", "next": "union_legal_mistake" },
      { "text": "専務に、先に話を通しておく", "next": "union_crushed_early" }
    ]
  },

  "union_registration_process": {
    "text": "日曜のたびに集まって、ひと月かけて勉強した。\n\n「登録って、どこかに出しに行くのか？」\n\n「いらないらしい。その代わり、規約を作って、誰が組合員かをはっきりさせる。それから、会社に書面で知らせる」\n\n「会社に知らせるのか。わざわざ？」\n\n「知らせないと、話し合いを申し込めない」\n\n後輩が、ドリンクバーのコップを両手で握った。\n\n知らせたら、もう後戻りはできない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "規約を作り、組合ができたことを会社に知らせる", "next": "form_union_three" },
      { "text": "規約はまだだが、要求だけ先に伝える", "next": "informal_group_failure" },
      { "text": "知らせるのは後にして、こっそり仲間を増やす", "next": "union_info_leak" }
    ]
  },

  "form_union_three": {
    "text": "俺と、同期と、後輩。三人で労働組合を作った。\n\n規約に名前を書く。委員長は俺になった。\n\n「委員長って感じじゃないよな、お前」\n\n「お前もだろ、書記長」\n\n後輩が笑った。三人で笑ったのは、いつ以来だろう。\n\n翌朝、人事部に書面を出した。人事部長は、二回読んでから顔を上げた。\n\n「……分かりました。お預かりします」\n\n丁寧な声だった。その日の昼には、部屋の誰も俺たちと目を合わせなくなった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "残業代について、団体交渉を申し入れる", "next": "company_union_busting" },
      { "text": "怖くなって、組合をやめようと言う", "next": "union_dissolution" }
    ]
  },

  "company_union_busting": {
    "text": "交渉を申し入れた次の日、後輩が人事部に呼ばれた。\n\n30分たって、真っ青な顔で戻ってきた。\n\n「『組合なんかやめて、真面目に仕事しろ』って。『将来のことも考えなさい』って」\n\n部長が、煙草の匂いをさせて通りかかる。\n\n「お前ら、組合ごっこしてるんだって？w」\n\n一番断れない人間から、先に狙われた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "日付と言われたことを、三人で記録する", "next": "union_member_wavering" },
      { "text": "怒って、人事部長の部屋に向かう", "next": "violent_confrontation" },
      { "text": "後輩を守るために、組合を解散する", "next": "union_dissolution" }
    ]
  },

  "union_member_wavering": {
    "text": "次の週、同期が給湯室で言った。\n\n「主任にならないかって言われた。組合を抜けるならって」\n\n「……それで？」\n\n「まだ、何も言ってない」\n\n後輩も、うつむいたまま口を開いた。\n\n「俺は、ボーナスを出すって言われました。俺にだけ」\n\n今年のボーナスはカットのはずだ。赤字だから、と聞いていた。\n\n金はあったのだ。俺たちに払う気がなかっただけで。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "なぜ組合を作ったのか、三人でもう一度話す", "next": "gather_union_evidence" },
      { "text": "「受けたほうがいいよ」と言う", "next": "union_split" },
      { "text": "「裏切るのか」と責める", "next": "union_internal_conflict" }
    ]
  },

  "gather_union_evidence": {
    "text": "ファミレスの机に、三人の給与明細を並べた。\n\n残業代、110円。110円。110円。\n\n「見事にそろってるな」と同期が言った。それから、長い息を吐いた。\n\n「主任になったら、これを誰かに渡す側になるんだよな」\n\n「俺、断ってきます」と後輩が言った。「一人だけもらっても、使えないっすよ」\n\n次は、働いた時間を証明するものが要る。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "三人で手分けして、記録を集める", "next": "union_legal_support" },
      { "text": "二人を危ない目にあわせず、一人で集める", "next": "evidence_discovered" },
      { "text": "明細があれば十分だ。すぐ交渉に臨む", "next": "union_legal_mistake" }
    ]
  },

  "union_legal_support": {
    "text": "退社の時刻。深夜に送ったメール。タクシーの領収書。三人分を合わせると、段ボール箱ひとつになった。\n\n交渉の日が近づいたころ、人事部長から連絡が来た。\n\n「大ごとにせず、一人5万円で終わりにしませんか」\n\n5万円。残業代の110円が、何百か月分だろう。\n\n「欲しいっすね、5万円」後輩が正直に言って、三人とも黙った。\n\n会社側は、弁護士を連れてくるらしい。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "こちらも、労働問題に詳しい弁護士に同席を頼む", "next": "demand_overtime_pay" },
      { "text": "お金がかかる。三人だけで交渉に臨む", "next": "union_legal_mistake" },
      { "text": "5万円で、終わりにする", "next": "weak_union_settlement" }
    ]
  },

  "demand_overtime_pay": {
    "text": "団体交渉の日が来た。\n\n会議室の向かいには、人事部長、専務、部長、それに会社の弁護士。専務は話が始まってからずっと、部長の顔ばかり見ている。\n\n「残業代の、未払い分の支払いを求めます」\n\n声が裏返った。部長が鼻で笑う。\n\n「払ってるだろ、残業代。明細に110円って書いてあるじゃん」\n\n専務が、小さくうなずいた。\n\n「だいたい、好きで残ってたんだろ？」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "記録を並べ、一日ずつ説明する", "next": "first_negotiation_tactics" },
      { "text": "「ふざけるな」と怒鳴る", "next": "union_bargaining_breakdown" },
      { "text": "気圧されて、「半分でもいいです」と言う", "next": "weak_union_settlement" }
    ]
  },

  "first_negotiation_tactics": {
    "text": "4月3日、23時12分。4月4日、22時40分。4月5日は、土曜日。\n\n読み上げていくうちに、声の震えが止まった。\n\n同席の弁護士が続ける。「残業には、2割5分以上を上乗せした賃金が必要です。労働基準法に書いてあります」\n\n会社の弁護士は、メモを取る手を止めた。人事部長が咳払いをする。\n\n「お気持ちは分かります。ですが、会社は赤字です。払えば、会社が潰れます。そうなれば、皆さんの仕事もなくなりますよ」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「本当に払えないのか、資料を見せてください」", "next": "company_divide_strategy" },
      { "text": "「では、払える分だけでいいです」", "next": "weak_union_settlement" }
    ]
  },

  "company_divide_strategy": {
    "text": "資料は出てこないまま、休憩になった。\n\n廊下で、人事部長が後輩に何か話している。戻ってきた後輩は、椅子に座らなかった。\n\n「俺の分だけ、今日払うって言われました。先輩たちには言うなって」\n\n言うなと言われたことを、後輩は言った。\n\n手が震えていた。それでも、「は、はい」とは答えてこなかったのだ。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "三人一緒でなければ受けない、と会社に返す", "next": "cut_executive_pay" },
      { "text": "「もらっておけよ」と、後輩に言う", "next": "union_split" },
      { "text": "「もう話すことはない」と席を立つ", "next": "union_bargaining_breakdown" }
    ]
  },

  "cut_executive_pay": {
    "text": "「赤字なら、役員の報酬は減らしたんですか」\n\n同期が言った。いつもの軽い調子だった。\n\n「それと、1時間以上の煙草休憩は、給料から引いてるんですか」\n\n部長の顔が、真っ赤になった。\n\n「お前ら、全員クビにしてやる！」\n\n会議室が静かになった。机の上では、始まる前に断って置いた録音機が、赤く光っている。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "「今の発言も、記録に残します」とだけ言う", "next": "recording_evidence_timing" },
      { "text": "「これ、ネットに流しますよ」と迫る", "next": "evidence_backfire" },
      { "text": "「やれるもんならやってみろ」と言い返す", "next": "union_bargaining_breakdown" }
    ]
  },

  "recording_evidence_timing": {
    "text": "二回目の交渉に、部長はいなかった。\n\n「部長には、席を外してもらいました」\n\nそう言ったのは専務だった。この人が自分から話すのを、初めて聞いた気がした。\n\n会社の弁護士が、静かに言う。「組合を理由に辞めさせることは、法律で禁じられています。先日の発言は、なかったことにしていただけませんか」\n\n部長の一言で、立場が入れ替わっていた。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "なかったことにはせず、未払い分の全額を求める", "next": "negotiation_final_stage" },
      { "text": "今のうちに、慰謝料も部長のクビも全部求める", "next": "union_bargaining_breakdown" }
    ]
  },

  "negotiation_final_stage": {
    "text": "「全額、お支払いします」\n\n人事部長が言った。後輩が、俺の袖をつかんだ。\n\n「ただし、条件があります。このことは、他の社員には話さないでください」\n\n三人の分は払う。だから、黙っていろ。\n\n他の席にも、110円の明細は配られている。あの人たちは、何も知らないままだ。\n\n「お三方には、悪い話ではないでしょう」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n43.mp3",
    "choices": [
      { "text": "「その条件は、受けられません」", "next": "win_overtime_pay" },
      { "text": "三人のために、条件を受け入れる", "next": "small_union_success" }
    ]
  },

  "win_overtime_pay": {
    "text": "長い沈黙のあと、専務が言った。\n\n「……条件は、外してください。払いましょう」\n\n次の給料日、明細を開いた。桁が、いくつも違っていた。\n\n「印刷ミスじゃないよな」と同期が言った。後輩は、明細を何度も見て、鼻をすすった。\n\nその日の帰り、廊下で呼び止められた。違う部署の、名前も知らない人だった。\n\n「組合って、俺でも入れますか」",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [
      { "text": "一人ずつ会って、話を聞く", "next": "union_expansion_planning" },
      { "text": "勢いに乗って、全社員にメールを送る", "next": "premature_expansion" },
      { "text": "「俺たちは、もう終わったので」と断る", "next": "small_union_success" }
    ]
  },

  "union_expansion_planning": {
    "text": "昼休みに一人ずつ会った。話を聞くだけの日もあった。\n\nある日、向かいに座ったのは、いつも定時で帰る人だった。\n\n「俺は残業してないから、関係ないと思ってた」\n\nその人は、明細を机に置いた。\n\n「でも、ボーナスはカットされた。土曜も出てる。関係なくなかったよ」\n\n半年で、組合員は20人になった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [
      { "text": "このまま、一人ずつ増やしていく", "next": "management_resistance" },
      { "text": "もう十分だ。明日、全員で仕事を止めよう", "next": "premature_expansion" }
    ]
  },

  "management_resistance": {
    "text": "部長が、違う部署の部長を廊下で問い詰めていた。\n\n「お前んとこの若いのも、組合に入ったらしいな。管理できてないんじゃないか？」\n\n次の日から、その部署の組合員だけ、仕事を外された。\n\n「抜けたい」という連絡が、三人から続けて来た。\n\n「すみません。家族がいるので」\n\n責められるわけがない。俺だって、怖くなかった日は一日もない。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": [
      { "text": "労働委員会に、組合への嫌がらせだと申し立てる", "next": "company_reform_negotiation" },
      { "text": "「ここで抜けるのは裏切りだ」と引き止める", "next": "union_internal_conflict" },
      { "text": "新しい人には抜けてもらい、三人に戻る", "next": "small_union_success" }
    ]
  },

  "company_reform_negotiation": {
    "text": "労働委員会は、組合への嫌がらせがあったかどうかを調べる所だ。会社にも、書類の提出が求められた。\n\nしばらくして、専務が一人で来た。部長は一緒ではなかった。\n\n「私は、ずっと部長に任せきりでした」\n\nそれは、みんな知っている。\n\n「何から変えればいいですか」\n\nそれを聞かれたのは、この会社に入って初めてだった。",
    "background": "/images/bg/office.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": [
      { "text": "残業、土曜出勤、飲み会。順番と期限を決めて変える", "next": "company_wide_union" },
      { "text": "「来月までに全部変えろ。でなければ話はしない」", "next": "union_bargaining_breakdown" }
    ]
  },

  "company_wide_union": {
    "text": "1年たった。\n\n組合員は、社員の半分を超えた。残業代は働いた分だけ明細に載る。土曜出勤はなくなった。飲み会は、行きたい人だけが行く。なぜか夏にやっていた忘年会も、なくなった。\n\n全部が良くなったわけではない。忙しい日はあるし、部長はまだ部長だ。ただ、煙草休憩から15分で戻ってくるようになった。\n\n17時。後輩が席を立った。\n\n「お先に失礼します」\n\n大きな声だった。何人かが「お疲れ」と返す。\n\n同期が囁く。「今週の土曜、何する？」\n\nしばらく考えて、笑ってしまった。休みの日に何をするのか、すぐには思いつかなかった。\n\n「海でも行くか。三人で」\n\n【グッドエンド：労働組合で会社改革成功】",
    "background": "/images/bg/beach.jpg",
    "bgm": "/bgm/n99.mp3",
    "choices": []
  },

  "union_solo_failure": {
    "text": "二人には「やっぱりやめた」と言った。巻き込んで、二人まで潰されたら申し訳ない。\n\n組合は、二人いないと作れない。だから、一人で人事部に行った。\n\n「残業代を、払ってください」\n\n「それは、あなた一人のご意見ですか」\n\n「……はい」\n\n「他の方からは、伺っていませんね」\n\nそれで終わりだった。\n\n給湯室の前を通ると、同期と後輩の話し声が聞こえた。\n\n「先輩、なんでやめたんですかね」\n\n「さあな。俺たちじゃ、頼りにならなかったんだろ」\n\nドアは、開けられなかった。\n\n【バッドエンド：一人で抱え込み組合が成立せず空回り】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_info_leak": {
    "text": "声をかけた人は、みんな「いいね」と言ってくれた。\n\n3日後、部長が俺の机に来た。\n\n「組合、作るんだって？ 俺も入れてくれよw」\n\n誰が話したのかは、分からない。悪気はなかったのかもしれない。\n\n翌週、異動の紙が配られた。同期は県外の営業所。後輩は倉庫。俺は、一人だけの部屋になった。\n\n「組合とは関係ありません。人員の見直しです」と人事部長は言った。\n\nまだ、組合はできていなかった。規約も、名簿も、何も残していなかった。だから、関係があると言い返せるものも、何もなかった。\n\n【バッドエンド：情報漏洩で組合が潰される】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_legal_mistake": {
    "text": "「未払いの残業代を、払ってください」\n\n会社の弁護士が、穏やかに聞いた。\n\n「全部で、おいくらですか。計算の根拠も教えてください」\n\n三人で顔を見合わせた。働いた時間に、いくらを掛けて、何割を足すのか。誰も計算していなかった。\n\n「毎日、遅くまで働いて、110円なんです」\n\n「お気持ちは分かります。ですが、それでは検討のしようがありませんね」\n\n部長が、机の下で携帯をいじっている。\n\n「本日の話し合いの記録です。ここに署名を」\n\n早く部屋を出たくて、三人とも名前を書いた。小さな字で「今後、残業代の請求はしません」とあるのに気づいたのは、帰りの電車の中だった。\n\n【バッドエンド：法的知識不足で組合活動失敗】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_crushed_early": {
    "text": "「組合？ 君たちの気持ちは、よく分かるよ」\n\n専務は、最後まで話を聞いてくれた。\n\n「悪いようにはしない。私から、うまく言っておくから」\n\nほっとして部屋を出た。\n\n夕方、部長に三人とも呼ばれた。\n\n「専務から聞いたぞ。会社に不満があるんだってなあ」\n\n部長の言うがまま。同期が言っていたとおりだった。\n\nその日から、俺たちの仕事だけが倍になった。ひと月後、後輩が辞め、同期も辞めた。\n\n廊下ですれ違うと、専務は今も、すまなそうに笑う。\n\n【バッドエンド：会社に先手を打たれて組合潰される】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "informal_group_failure": {
    "text": "「みんな、残業代のことで困っています」\n\n人事部長は、手帳を開いた。\n\n「みんな、とは。どなたですか」\n\n後ろにいる二人の名前を、言えなかった。まだ規約も名簿もない。ここで名前を出せば、二人だけが目を付けられる。\n\n「……俺が、そう思っているだけです」\n\n「そうですか。では、個人のご相談として承ります」\n\n手帳が閉じられた。\n\n次の月、俺の評価だけが下がった。二人は何も言わなかった。俺も、何も言えなかった。日曜のファミレスには、もう誰も行っていない。\n\n【バッドエンド：名前を言えなかった組合】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "violent_confrontation": {
    "text": "「後輩を脅すのは、やめてください」\n\n「脅してなどいませんよ。将来の相談に乗っただけです」\n\n人事部長は、書類から目も上げなかった。\n\n気づいたら、机越しに胸ぐらをつかんでいた。湯気の立つ茶が、床にこぼれた。\n\nすぐに手を離した。でも、もう遅かった。\n\n俺は解雇された。組合の委員長が人事部長につかみかかった。その話だけが会社に残り、残業代の話は消えた。\n\n後輩からメッセージが届いた。\n\n「俺のせいで、すみません」\n\n違う、と打った。送る前に、画面が涙で見えなくなった。\n\n【バッドエンド：暴力沙汰で解雇】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_dissolution": {
    "text": "「やめよう。ここまでにしよう」\n\n俺が言うと、同期は「そうか」とだけ言った。後輩は、何か言いかけて、うなずいた。\n\n人事部長に、解散すると伝えた。\n\n「賢明なご判断です」\n\n次の日から、部長は機嫌が良かった。\n\n「いやあ、一時はどうなるかと思ったよ。じゃあ、これ。三人で今日中な」\n\n机に、資料の束が置かれた。前より、ずっと厚い。\n\n一度あきらめた人間には、もう遠慮はいらないのだ。\n\n22時。三人で並んで、残業パンを食べた。誰も、あの規約の話はしなかった。\n\n【バッドエンド：会社の圧力に屈して組合解散】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_split": {
    "text": "「そのほうがいいよ。無理に付き合わせて、悪かった」\n\n優しい言葉のつもりだった。\n\n後輩は「……はい」と答えて、しばらく俺の顔を見ていた。引き止めてほしかったのだと気づいたのは、ずっと後だ。\n\nひと月後、同期は主任になった。\n\n「悪いな」と同期は言った。「これ、今日中に頼む」\n\n部長の束が、同期の手を通って、俺の机に置かれた。\n\n組合員は、俺一人になった。一人では、もう組合とは呼べない。\n\n【バッドエンド：組合分裂で孤立無援】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "union_internal_conflict": {
    "text": "言ってしまってから、部屋の空気が変わったのが分かった。\n\n同期が、ゆっくり立ち上がった。\n\n「お前さ。今の言い方、部長にそっくりだぞ」\n\n返す言葉がなかった。\n\n「すみません」と、小さな声がくり返している。謝らせたかったわけではない。\n\n次の集まりには、誰も来なかった。\n\n会社は、もう何もしてこなかった。する必要がなくなったのだ。\n\n組合を壊したのは、会社ではなかった。\n\n【バッドエンド：内部対立で組合崩壊】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "weak_union_settlement": {
    "text": "「では、その金額で」\n\n人事部長の返事は、早かった。早すぎた。もっと払うつもりで来ていたのだと、そのとき分かった。\n\n三人で分けて、一人5万円。\n\n「まあ、ゼロよりはいいよな」と同期が言った。俺も、そう思うことにした。\n\n翌月の明細には、また110円と書いてあった。\n\n「あれは、もう解決した話でしょう」\n\n人事部長は、三人の署名が入った紙を見せた。\n\n廊下で、違う部署の人が話していた。「組合作っても、5万円か」\n\n【バッドエンド：不利な和解で組合の威信失墜】",
    "background": "/images/bg/bad_end_office.jpg",
    "bgm": "/bgm/d6.mp3",
    "choices": []
  },

  "evidence_backfire": {
    "text": "部長の顔から、血の気が引いた。\n\n勝った、と思った。3秒くらいは。\n\n会社の弁護士が、静かに言った。\n\n「今のは、要求が通らなければ会社の評判を落とす、という意味ですか」\n\n「いや、それは……」\n\n「こちらも、録音しています」\n\n次の日から、話し合いは俺たちが会社を脅したかどうかの話になった。残業代の話は、もう誰もしない。\n\n正しいことを言う機会は、たしかに俺の手の中にあった。使い方を、一度だけ間違えた。\n\n【バッドエンド：切り札の使い方を間違える】",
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

  "small_union_success": {
    "text": "三人の明細にだけ、正しい残業代が載るようになった。\n\n俺たちは、もう20時に帰れる。タクシー代の心配もしなくていい。\n\n22時、忘れ物を取りに会社へ戻った。\n\nフロアの明かりがついていた。違う部署の新人が、一人でパンを食べながら画面に向かっている。\n\n「お疲れ様です」と、その子は笑った。「大丈夫です。もう少しなんで」\n\n残業代はいくらだ、とは聞けなかった。答えは知っている。\n\n「無理するなよ」\n\nそう言って、忘れ物を持って、帰った。\n\n【バッドエンド：小さな成功に満足して全社改革を放棄】",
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
};
