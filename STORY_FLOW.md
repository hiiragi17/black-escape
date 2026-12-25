# ブラック企業からの脱出 - ストーリーフローチャート

> このドキュメントは自動生成されています。
> 生成コマンド: `npm run story:build`

## ストーリー統計

- **総シーン数**: 154
- **到達可能シーン数**: 154
- **到達不可能シーン数**: 0
- **総エンディング数**: 52
  - グッドエンド: 3 (到達可能: 3)
  - バッドエンド: 49 (到達可能: 49)

## エンディング一覧

### グッドエンド

- ✅ **労働組合で会社改革成功** (`company_wide_union`)
- ✅ **転職成功で新たな人生へ** (`parting_and_cry_then_jobhunt`)
- ✅ **弁護士による和解成功** (`receive_settlement_money`)

### バッドエンド

- ✅ **窓の明かりの、内側** (`another_black_company`)
- ✅ **携帯を見せるだけで** (`apologized_on_knees`)
- ✅ **言ってやった、その日だけ** (`bragged_offer`)
- ✅ **怒る相手を間違えた** (`client_lawyer_conflict`)
- ✅ **消えたメール** (`deleted_mail`)
- ✅ **何もない机** (`empty_desk`)
- ✅ **切り札の使い方を間違える** (`evidence_backfire`)
- ✅ **証拠集めがバレて退職勧告** (`evidence_discovered`)
- ✅ **過労で体調崩して強制退職** (`health_breakdown`)
- ✅ **即日解決** (`incompetent_lawyer`)
- ✅ **名前を言えなかった組合** (`informal_group_failure`)
- ✅ **1時間の演説** (`interview_complaint`)
- ✅ **期限を過ぎていく夜** (`intimidation_success`)
- ✅ **もう、おかしいと思わない** (`job_search_burnout`)
- ✅ **勝訴、払う相手なし** (`judgment_too_late`)
- ✅ **話せば分かる、と言われて** (`lawyer_initial_consultation_bad`)
- ✅ **怒鳴ったのは、一度だけ** (`lawyer_negotiation_breakdown`)
- ✅ **大したことじゃないんですが** (`lawyer_refuses_case`)
- ✅ **白い日** (`lawyer_white_days`)
- ✅ **逃げ切った、ひとりで** (`left_junior_behind`)
- ✅ **報復で精神を病んで退職** (`mental_breakdown`)
- ✅ **記録の上では、もう誰もいない** (`moderate_improvement_ending`)
- ✅ **忍耐力を買われて** (`patience_hired`)
- ✅ **拙速な拡大で管理職の反撃** (`premature_expansion`)
- ✅ **衝動的暴行で人生破綻** (`punch_boss`)
- ✅ **一晩、500円** (`quick_low_settlement`)
- ✅ **日付を書き直した退職届** (`resignation_dragged`)
- ✅ **急いだ署名** (`rushed_signature`)
- ✅ **小さな成功に満足して全社改革を放棄** (`small_union_success`)
- ✅ **割れた画面** (`snatched_phone`)
- ✅ **後輩を見捨てる** (`thirty_minutes_condition`)
- ✅ **「そのうち慣れるよ」** (`told_junior_to_endure`)
- ✅ **一つずつ、条件を消していく** (`transfer_regret`)
- ✅ **この灰皿の下に** (`under_ashtray`)
- ✅ **11ページ目の一文** (`unfair_contract_terms`)
- ✅ **話し合いの席を失う** (`union_bargaining_breakdown`)
- ✅ **会社に先手を打たれて組合潰される** (`union_crushed_early`)
- ✅ **会社の圧力に屈して組合解散** (`union_dissolution`)
- ✅ **情報漏洩で組合が潰される** (`union_info_leak`)
- ✅ **内部対立で組合崩壊** (`union_internal_conflict`)
- ✅ **法的知識不足で組合活動失敗** (`union_legal_mistake`)
- ✅ **貼り紙だけの改革** (`union_poster_reform`)
- ✅ **六人のストライキ** (`union_six_strike`)
- ✅ **一人で抱え込み組合が成立せず空回り** (`union_solo_failure`)
- ✅ **組合分裂で孤立無援** (`union_split`)
- ✅ **口約束の分割払い** (`union_verbal_promise`)
- ✅ **暴力沙汰で解雇** (`violent_confrontation`)
- ✅ **不利な和解で組合の威信失墜** (`weak_union_settlement`)
- ✅ **過労で限界に達する** (`work_alone_suffer`)

## フローチャート

```mermaid
graph TD

  %% スタイル定義
  classDef goodEnding fill:#4ade80,stroke:#22c55e,stroke-width:3px,color:#000
  classDef badEnding fill:#f87171,stroke:#ef4444,stroke-width:3px,color:#000
  classDef unreachable fill:#9ca3af,stroke:#6b7280,stroke-width:2px,color:#fff,stroke-dasharray: 5 5
  classDef start fill:#60a5fa,stroke:#3b82f6,stroke-width:3px,color:#000

  talk_to_boss_comment_break{"「なんですか」  渋々部長の元へ行く。ど"}
  talk_to_boss_ignore{"「すみません、冗談です」  頭を下げた。"}
  receive_document_task{"「……えっ」  渡されたのは大量の資料。"}
  ask_boss_why{"「なぜ今日中なんですか？」  「俺が今日"}
  refuse_boss_task{"部長の顔つきが、変わった。  「……ふー"}
  accept_task_reluctantly{"自分に拒否権などあるわけがない。仕事を引"}
  laugh_off_and_work{"「ははは……そうですね」  適当に笑って"}
  ignore_age_remark{"聞こえなかったことにして、書類を自分の机"}
  ask_junior_for_help{"今年入ったばかりの新人で、気立てが良い。"}
  ask_colleague_for_help{"「ちょっと、手伝ってくれないか？ この量"}
  work_with_junior{"「できました……」  結局0時前までかか"}
  attend_drinking_with_boss{"ここで断ったら面倒なことになる。俺は後輩"}
  listen_silently_to_lecture{"結局黙って聞き、空が明るくなる少し前に解"}
  tell_junior_the_truth{"「……え？」  「こんな会社、もう嫌だ」"}
  tell_junior_to_quit{"「いや、こんな会社辞めた方がいいよ」  "}
  parting_and_cry_then_jobhunt["転職成功で新たな人生へ"]
  work_alone_midnight{"17時になった瞬間、いつもの数人が帰って"}
  work_alone_suffer["過労で限界に達する"]
  thirty_minutes_condition["後輩を見捨てる"]
  mental_breakdown["報復で精神を病んで退職"]
  start{"ここは片田舎のとある会社。8時出社で20"}
  consider_job_change{"このところずっと脳内にちらついていた。で"}
  consult_senmu{"専務の席は、部長より奥にある。役職は上の"}
  awkward_smile{"聞こえないフリをして、画面を見つめ続ける"}
  sarcastic_reply{"「えらく長い休憩でしたね」  思わず口か"}
  run_away_quickly{"「待てよ！」  背中で怒鳴り声を聞きなが"}
  leave_on_time{"17時。いつもの数人が、当たり前のように"}
  leave_confidently{"部長が後ろで何か言っていたが、聞こえない"}
  eat_overtime_bread{"17時、総務の机に段ボールが置かれる。残"}
  taxi_home{"終電がなくなった。タクシーで帰るしかない"}
  complain_to_colleague{"「部長、本当にひどいよな」  「自分は1"}
  joint_job_hunting{"同期と一緒に、転職活動を始めることにした"}
  procrastinate{"履歴書を書いて、休みを取って、面接に行っ"}
  accept_overtime_daily{"残業は当たり前。そう思うことにしたら、少"}
  health_breakdown["過労で体調崩して強制退職"]
  punch_boss["衝動的暴行で人生破綻"]
  job_hunt_start{"職務経歴書の画面を開いて、手が止まった。"}
  job_hunt_in_secret{"「成果」の欄を、そのまま送った。返事はほ"}
  first_interview{"午後だけ休みを取った。平日の昼間に、会社"}
  interview_honest{"「一、会社は家族！ 一、残業は愛！ 一、"}
  resignation_day{"翌日、書面が届いた。残業代は、1分から出"}
  resign_phone_threat{"「一身上の都合により！」  声は、社訓の"}
  walk_home_last_day{"番号を最後まで読み上げると、部長は携帯を"}
  patience_hired["忍耐力を買われて"]
  another_black_company["窓の明かりの、内側"]
  told_junior_to_endure["「そのうち慣れるよ」"]
  job_search_burnout["もう、おかしいと思わない"]
  interview_complaint["1時間の演説"]
  bragged_offer["言ってやった、その日だけ"]
  under_ashtray["この灰皿の下に"]
  resignation_dragged["日付を書き直した退職届"]
  apologized_on_knees["携帯を見せるだけで"]
  snatched_phone["割れた画面"]
  left_junior_behind["逃げ切った、ひとりで"]
  consult_lawyer_first{"弁護士に頼む。言葉にすると、急に大ごとに"}
  lawyer_initial_consultation{"「さかのぼって請求できるのは、今の法律で"}
  evidence_collection_phase{"2番まで歌ったところで、弁護士は目頭を押"}
  lawyer_strategy_meeting{"ピースの写真が、ふた月分たまった。どの写"}
  lawyer_individual_negotiation{"同期は「やっと数字の使い道ができた」と言"}
  company_initial_response{"請求額を読み上げると、部屋がざわついた。"}
  negotiation_pressure_tactics{"赤ペンの返事の次の週、俺の席は、部屋の一"}
  labor_tribunal{"裁判所の部屋は、思っていたより狭かった。"}
  settlement_amount_negotiation{"「そうだろ！」  部長は、反射で言った。"}
  company_counteroffer{"部長は長いこと黙って、「……全額で」と言"}
  settlement_agreement_review{"11羽目を折ろうとして、手が止まった。こ"}
  receive_settlement_money["弁護士による和解成功"]
  incompetent_lawyer["即日解決"]
  lawyer_initial_consultation_bad["話せば分かる、と言われて"]
  lawyer_refuses_case["大したことじゃないんですが"]
  lawyer_white_days["白い日"]
  deleted_mail["消えたメール"]
  empty_desk["何もない机"]
  client_lawyer_conflict["怒る相手を間違えた"]
  intimidation_success["期限を過ぎていく夜"]
  lawyer_negotiation_breakdown["怒鳴ったのは、一度だけ"]
  quick_low_settlement["一晩、500円"]
  rushed_signature["急いだ署名"]
  unfair_contract_terms["11ページ目の一文"]
  judgment_too_late["勝訴、払う相手なし"]
  labor_inspection{"向かいに座った職員は、給与明細の「残業代"}
  plan_anonymous_report{"「会社に、誰が言ったか知られますか」  "}
  gather_evidence_with_colleague{"「労基に行ったのか。お前が？」  同期は"}
  submit_evidence_report{"ひと月後、会社に労基署の人が来た。  会"}
  admit_report{"「……へえ。お前が」  部長は、それ以上"}
  wait_investigation_results{"会社に、是正勧告が出た。法律に違反してい"}
  continue_improved_company{"三か月は、本当に良かった。20時には、部"}
  moderate_improvement_ending["記録の上では、もう誰もいない"]
  transfer_regret["一つずつ、条件を消していく"]
  evidence_discovered["証拠集めがバレて退職勧告"]
  union_route{"「労働組合とか、ないのかなあ」  「うち"}
  research_union{"組合は、二人いれば作れる。役所への届け出"}
  union_member_recruitment{"給湯室に、同期と後輩を呼んだ。  「組合"}
  union_after_report{"「三人で、組合を作らないか」  「部長に"}
  union_ask_alone{"二人の名前が出る前に、俺だけで確かめてお"}
  union_nice_replies{"三日で、五人に声をかけた。みんな「いいね"}
  union_preparation_meeting{"日曜の昼、ファミレスに三人で集まった。本"}
  union_ask_total{"「未払いの残業代を、払ってください」  "}
  union_small_print{"帰りの電車で、持ち帰った紙を三人で読んだ"}
  union_senmu_listens{"「君たちの気持ちは、よく分かるよ」  専"}
  union_registration_process{"「登録って、どこかに出しに行くんすか」 "}
  form_union_three{"俺と、同期と、後輩。三人で労働組合を作っ"}
  union_quiet_weeks{"二週間、何も起きなかった。誰も何も言わな"}
  company_union_busting{"交渉を申し入れた次の日、後輩が人事部に呼"}
  union_future_talk{"「脅してなどいませんよ。将来の相談に乗っ"}
  union_behind_desk{"俺は、机の向こうへ回った。人事部長が、初"}
  union_member_wavering{"次の週、同期が給湯室で言った。  「主任"}
  union_up_to_you{"「決めていいって」と同期が言った。「それ"}
  union_failed_bluff{"人事部に行った後輩は、30分で戻ってきた"}
  gather_union_evidence{"ファミレスの机に、三人の給与明細を並べた"}
  union_night_copy{"誰もいないフロアで、棚の勤怠表を開いた。"}
  union_legal_support{"退社の時刻。深夜に送ったメール。タクシー"}
  union_day_before{"交渉の前の日、「打ち合わせ」と言われて会"}
  union_ready_paper{"団体交渉の日が来た。  会議室の向かいに"}
  demand_overtime_pay{"団体交渉の日が来た。  会議室の向かいに"}
  union_he_said{"「残れなんて、一度も言ってないぞ」  部"}
  union_read_payslip{"何も言わずに、給与明細を部長の前に置いた"}
  first_negotiation_tactics{"4月3日、23時12分。4月4日、22時"}
  union_same_numbers{"会社の弁護士が、勤怠表を開いた。俺の写し"}
  union_smiling_promise{"弁護士が先に帰ったあと、人事部長が追いか"}
  union_same_amount{"「精一杯の額です」と出された紙には、一人"}
  company_divide_strategy{"次の交渉でも、頼んだ答えは出てこないまま"}
  cut_executive_pay{"同期が言った。いつもの軽い調子だった。 "}
  union_recording_power{"部長の怒鳴り声が、小さな機械から流れた。"}
  recording_evidence_timing{"次の交渉に、部長はいなかった。  「部長"}
  union_notebook_line{"「『あの子は、少し要領が悪いでしょう。来"}
  union_boss_first{"専務は、しばらく黙っていた。  「……そ"}
  negotiation_final_stage{"人事部長が言った。後輩が、俺の袖をつかん"}
  union_safe_answer{"「全額です。受けたほうが、安全です」  "}
  union_way_home{"「俺たち、よくやったよな」と同期が言った"}
  win_overtime_pay{"長い沈黙のあと、専務が言った。  「……"}
  union_expansion_planning{"昼休みに一人ずつ会った。話を聞くだけの日"}
  union_six_hands{"「やりましょう」と手を挙げたのは、六人だ"}
  union_step_in{"廊下で、部長の声がした。違う部署の部長を"}
  management_resistance{"次の週から、違う部署の組合員も、仕事を外"}
  union_right_argument{"残業代のこと。法律のこと。会社は辞めさせ"}
  company_reform_negotiation{"しばらくして、専務が一人で来た。部長は一"}
  company_wide_union["労働組合で会社改革成功"]
  union_solo_failure["一人で抱え込み組合が成立せず空回り"]
  union_info_leak["情報漏洩で組合が潰される"]
  union_legal_mistake["法的知識不足で組合活動失敗"]
  union_crushed_early["会社に先手を打たれて組合潰される"]
  informal_group_failure["名前を言えなかった組合"]
  violent_confrontation["暴力沙汰で解雇"]
  union_dissolution["会社の圧力に屈して組合解散"]
  union_split["組合分裂で孤立無援"]
  union_internal_conflict["内部対立で組合崩壊"]
  weak_union_settlement["不利な和解で組合の威信失墜"]
  union_verbal_promise["口約束の分割払い"]
  evidence_backfire["切り札の使い方を間違える"]
  premature_expansion["拙速な拡大で管理職の反撃"]
  union_six_strike["六人のストライキ"]
  small_union_success["小さな成功に満足して全社改革を放棄"]
  union_bargaining_breakdown["話し合いの席を失う"]
  union_poster_reform["貼り紙だけの改革"]

  %% エッジの定義
  talk_to_boss_comment_break -->|"「これ」を見る"| receive_document_task
  talk_to_boss_comment_break -->|"「自分の仕事が、まだ終わってい..."| refuse_boss_task
  talk_to_boss_ignore -->|"「これ」を見る"| receive_document_task
  talk_to_boss_ignore -->|"「暇ではないです」"| refuse_boss_task
  receive_document_task -->|"「なぜ今日中なんですか？」"| ask_boss_why
  receive_document_task -->|"「わかりました……」"| accept_task_reluctantly
  receive_document_task -->|"「無理です」"| refuse_boss_task
  ask_boss_why -->|"「……わかりました」"| accept_task_reluctantly
  ask_boss_why -->|"「やっぱり無理です」"| refuse_boss_task
  refuse_boss_task -->|"手帳を持って、弁護士に相談する"| consult_lawyer_first
  refuse_boss_task -->|"一人では勝てない。労働組合の作..."| research_union
  refuse_boss_task -->|"労働基準監督署に相談する"| labor_inspection
  refuse_boss_task -->|"手帳を鞄に入れて、転職先を探す"| job_hunt_start
  accept_task_reluctantly -->|"よし殴ろう"| punch_boss
  accept_task_reluctantly -->|"適当に笑って誤魔化す"| laugh_off_and_work
  accept_task_reluctantly -->|"無視して仕事に戻る"| ignore_age_remark
  laugh_off_and_work -->|"後輩の手も借りよう"| ask_junior_for_help
  laugh_off_and_work -->|"同期の手も借りよう"| ask_colleague_for_help
  laugh_off_and_work -->|"けど、一人でやるしかない"| work_alone_midnight
  ignore_age_remark -->|"誰も巻き込めない。一人でやろう"| work_alone_suffer
  ignore_age_remark -->|"後輩の手を借りよう"| ask_junior_for_help
  ask_junior_for_help -->|"後輩と二人で仕上げる"| work_with_junior
  ask_junior_for_help -->|"同期にも声をかける"| ask_colleague_for_help
  ask_junior_for_help -->|"やっぱり悪い。一人でやることに..."| work_alone_suffer
  ask_colleague_for_help -->|"やっぱり二人には帰ってもらう"| work_alone_suffer
  ask_colleague_for_help -->|"三人で仕上げる"| work_with_junior
  work_with_junior -->|"断固として断る"| refuse_boss_task
  work_with_junior -->|"仕方なく付き合う"| attend_drinking_with_boss
  work_with_junior -->|"「30分だけなら」と条件をつけ..."| thirty_minutes_condition
  attend_drinking_with_boss -->|"反論する"| refuse_boss_task
  attend_drinking_with_boss -->|"黙って聞く"| listen_silently_to_lecture
  attend_drinking_with_boss -->|"席を立つ"| mental_breakdown
  listen_silently_to_lecture -->|"「こんな会社もう嫌だ」"| tell_junior_the_truth
  listen_silently_to_lecture -->|"「いや、こんな会社辞めた方がい..."| tell_junior_to_quit
  listen_silently_to_lecture -->|"「お互い頑張ろうな」"| job_hunt_start
  tell_junior_the_truth -->|"「一緒に転職活動しようか」"| job_hunt_start
  tell_junior_the_truth -->|"「二人で、労基に相談してみるか..."| labor_inspection
  tell_junior_to_quit -->|"「俺はいいんだよ」と笑う"| health_breakdown
  tell_junior_to_quit -->|"「……俺も、辞めるよ」"| job_hunt_start
  work_alone_midnight -->|"朝までに仕上げる"| work_alone_suffer
  work_alone_midnight -->|"束を残して、終電で帰る"| complain_to_colleague
  start -->|"そろそろ転職かなあ"| consider_job_change
  start -->|"転職活動面倒だしなあ"| procrastinate
  start -->|"専務に相談かなあ"| consult_senmu
  start -->|"労働組合とかないのかなあ"| union_route
  consider_job_change -->|"「なんですか」"| talk_to_boss_comment_break
  consider_job_change -->|"「えらく長い休憩でしたね」"| sarcastic_reply
  consider_job_change -->|"気がつかないフリをする"| awkward_smile
  consult_senmu -->|"「社内改革するしかないのか」"| union_route
  consult_senmu -->|"「やっぱり転職しかないかあ」"| consider_job_change
  consult_senmu -->|"「労基に相談してみるか」"| labor_inspection
  awkward_smile -->|"それでも、今日こそ定時で帰る"| leave_on_time
  awkward_smile -->|"諦めて残業する"| eat_overtime_bread
  awkward_smile -->|"同期に愚痴る"| complain_to_colleague
  sarcastic_reply -->|"「すみません、冗談です」と謝る"| talk_to_boss_ignore
  sarcastic_reply -->|"そのまま逃げる"| run_away_quickly
  run_away_quickly -->|"署名せずに、弁護士を探す"| consult_lawyer_first
  run_away_quickly -->|"署名して、転職活動を始める"| job_hunt_start
  run_away_quickly -->|"署名して、部長の下で働き続ける"| mental_breakdown
  leave_on_time -->|"「お先に失礼します」と言って帰..."| leave_confidently
  leave_on_time -->|"気が引けて、席に戻る"| eat_overtime_bread
  leave_confidently -->|"明細を持って、労働基準監督署に..."| labor_inspection
  leave_confidently -->|"このまま転職活動を始める"| job_hunt_start
  leave_confidently -->|"残してきた仕事が気になって、次..."| eat_overtime_bread
  eat_overtime_bread -->|"23時まで続ける"| taxi_home
  eat_overtime_bread -->|"同期に愚痴をこぼす"| complain_to_colleague
  taxi_home -->|"今夜のうちに、転職サイトに登録..."| job_hunt_start
  taxi_home -->|"会社と話し合う方法を調べる"| research_union
  taxi_home -->|"考えるのをやめて、目を閉じる"| procrastinate
  complain_to_colleague -->|"「一緒に転職活動しないか」"| joint_job_hunting
  complain_to_colleague -->|"「会社のほうを変えられないかな..."| union_route
  complain_to_colleague -->|"何も言わず、一人で転職活動を始..."| job_hunt_start
  joint_job_hunting -->|"自分だけでも続ける"| job_hunt_start
  joint_job_hunting -->|"先に、休みが取れる会社に変えら..."| research_union
  joint_job_hunting -->|"自分も、また今度にする"| procrastinate
  procrastinate -->|"残業は当たり前だと思うことにす..."| accept_overtime_daily
  procrastinate -->|"やっぱり、転職活動を始める"| job_hunt_start
  procrastinate -->|"「労働組合とか、ないのかなあ」..."| union_route
  accept_overtime_daily -->|"今の仕事が落ち着いたら、病院に..."| health_breakdown
  accept_overtime_daily -->|"このままではまずい。転職活動を..."| job_hunt_start
  accept_overtime_daily -->|"検査の結果を持って、労働基準監..."| labor_inspection
  job_hunt_start -->|"「忍耐力」を、3行かけて書く"| patience_hired
  job_hunt_start -->|"「一度も、定時で帰れていません..."| job_hunt_in_secret
  job_hunt_start -->|"担当者の言う、来週決まる会社に..."| another_black_company
  job_hunt_in_secret -->|"「俺は、慣れたよ」と笑ってみせ..."| told_junior_to_endure
  job_hunt_in_secret -->|"眠る時間を削って、応募の数を増..."| job_search_burnout
  job_hunt_in_secret -->|"隣に座って、一緒に電車を1本見..."| first_interview
  first_interview -->|"立ち上がって、今の会社の社訓を..."| interview_honest
  first_interview -->|"練習したとおり「挑戦したい」と..."| job_search_burnout
  first_interview -->|"今の会社の悪口を、1時間かけて..."| interview_complaint
  interview_honest -->|"「よろしくお願いします」と、そ..."| another_black_company
  interview_honest -->|"「書面をもらうまで、お断りしま..."| resignation_day
  interview_honest -->|"返事の前に、部長に内定を自慢す..."| bragged_offer
  resignation_day -->|"部長の机に、退職届をそっと置く"| under_ashtray
  resignation_day -->|"ひと月延ばして、後輩に仕事を全..."| resignation_dragged
  resignation_day -->|"社訓の代わりに、退職届を大声で..."| resign_phone_threat
  resign_phone_threat -->|"土下座して、「それだけは」と謝..."| apologized_on_knees
  resign_phone_threat -->|"「どうぞ。番号、読み上げます」"| walk_home_last_day
  resign_phone_threat -->|"部長の携帯を、力ずくで奪う"| snatched_phone
  walk_home_last_day -->|"「お互い頑張ろうな」と、笑って..."| left_junior_behind
  walk_home_last_day -->|"先輩らしくするのをやめて、声を..."| parting_and_cry_then_jobhunt
  walk_home_last_day -->|"会社に戻って、後輩の分の仕事を..."| health_breakdown
  consult_lawyer_first -->|"「即日解決」の事務所に、今日会..."| incompetent_lawyer
  consult_lawyer_first -->|"看板の字がいちばん下手な事務所..."| lawyer_initial_consultation
  consult_lawyer_first -->|"駅前の、いちばん立派な事務所に..."| lawyer_initial_consultation_bad
  lawyer_initial_consultation -->|"「大したことじゃないんですが」..."| lawyer_refuses_case
  lawyer_initial_consultation -->|"要点を、3分できれいにまとめる"| quick_low_settlement
  lawyer_initial_consultation -->|"立ち上がって、社訓を歌にして聞..."| evidence_collection_phase
  evidence_collection_phase -->|"会社のメールに、記録をためてい..."| deleted_mail
  evidence_collection_phase -->|"毎晩、時計の前でピースをして自..."| lawyer_strategy_meeting
  evidence_collection_phase -->|"記憶を頼りに、3年分の表を作る"| lawyer_white_days
  lawyer_strategy_meeting -->|"「部長を辞めさせたいんです」と..."| client_lawyer_conflict
  lawyer_strategy_meeting -->|"後輩に、証言を書いてもらう"| intimidation_success
  lawyer_strategy_meeting -->|"正の字の同期を、昼に誘う"| lawyer_individual_negotiation
  lawyer_individual_negotiation -->|"「ふざけるな」と、胸ぐらをつか..."| lawyer_negotiation_breakdown
  lawyer_individual_negotiation -->|"封筒を取り返して、朗読して拍手..."| company_initial_response
  lawyer_individual_negotiation -->|"おとなしく、会議室で30万円の..."| quick_low_settlement
  company_initial_response -->|"徹夜で、20枚の反論を書いて送..."| lawyer_negotiation_breakdown
  company_initial_response -->|"赤ペンで誤字を直して、送り返す"| negotiation_pressure_tactics
  company_initial_response -->|"もう疲れた。30万円で区切る"| quick_low_settlement
  negotiation_pressure_tactics -->|"弁当を広げ、17時に「お先です..."| labor_tribunal
  negotiation_pressure_tactics -->|"言われたとおり、20時までじっ..."| empty_desk
  negotiation_pressure_tactics -->|"いったん取り下げて、体を休める"| intimidation_success
  labor_tribunal -->|"涙ながらに、3年間を訴える"| lawyer_negotiation_breakdown
  labor_tribunal -->|"時刻と金額を、正確に読み上げる"| quick_low_settlement
  labor_tribunal -->|"部長の口まねで「今日中な」と言..."| settlement_amount_negotiation
  settlement_amount_negotiation -->|"「一言、謝ってください」と部長..."| client_lawyer_conflict
  settlement_amount_negotiation -->|"「全額か、部長が社訓を唱えるか..."| company_counteroffer
  settlement_amount_negotiation -->|"案を断って、判決まで争う"| judgment_too_late
  company_counteroffer -->|"金額だけ確かめて、署名する"| unfair_contract_terms
  company_counteroffer -->|"返事の前に、12枚で鶴を折り始..."| settlement_agreement_review
  company_counteroffer -->|"早く振り込むなら、と今日署名す..."| rushed_signature
  settlement_agreement_review -->|"額を下げられないように、このま..."| unfair_contract_terms
  settlement_agreement_review -->|"「では部長も2年、禁煙で」と書..."| receive_settlement_money
  settlement_agreement_review -->|"全部白紙に戻して、裁判でやり直..."| judgment_too_late
  labor_inspection -->|"一人では心細い。同期と後輩に、..."| union_member_recruitment
  labor_inspection -->|"自分の分を取り返すため、弁護士..."| consult_lawyer_first
  labor_inspection -->|"名前を伏せて申告できないか、聞..."| plan_anonymous_report
  plan_anonymous_report -->|"手元の明細だけで、今日申告する"| submit_evidence_report
  plan_anonymous_report -->|"いったん持ち帰り、同期と記録を..."| gather_evidence_with_colleague
  gather_evidence_with_colleague -->|"二人の手帳を持って、申告に行く"| submit_evidence_report
  gather_evidence_with_colleague -->|"会社のパソコンの記録も、写して..."| evidence_discovered
  submit_evidence_report -->|"「俺です」と手を挙げる"| admit_report
  submit_evidence_report -->|"黙ったまま、調査の結果を待つ"| wait_investigation_results
  admit_report -->|"何かされる前に、弁護士を探す"| consult_lawyer_first
  admit_report -->|"「三人で、組合を作らないか」と..."| union_after_report
  admit_report -->|"ここまでにして、次の会社を探す"| job_hunt_start
  wait_investigation_results -->|"これまでの分も取り返すため、弁..."| consult_lawyer_first
  wait_investigation_results -->|"元に戻されないよう、組合を作る..."| union_member_recruitment
  wait_investigation_results -->|"少しは良くなった。しばらく様子..."| continue_improved_company
  continue_improved_company -->|"前よりはましだと、打刻をして席..."| moderate_improvement_ending
  continue_improved_company -->|"もう無理だ。その場で辞めると言..."| transfer_regret
  continue_improved_company -->|"残りながら、転職活動を始める"| job_hunt_start
  union_route -->|"それでも、作り方を調べてみる"| research_union
  union_route -->|"会社を変えるより、自分が移る道..."| job_hunt_start
  union_route -->|"まず、外の窓口である労基署に聞..."| labor_inspection
  research_union -->|"信頼できる人に、声をかける"| union_member_recruitment
  research_union -->|"巻き込む怖さが勝ち、一人で会社..."| job_hunt_start
  research_union -->|"労基署で、会社のしていることを..."| labor_inspection
  union_member_recruitment -->|"二人は巻き込まず、まず一人で人..."| union_ask_alone
  union_member_recruitment -->|"この三人で、日曜に集まる"| union_preparation_meeting
  union_member_recruitment -->|"信用できそうな人にも、声をかけ..."| union_nice_replies
  union_after_report -->|"この三人で、日曜に集まる"| union_preparation_meeting
  union_after_report -->|"信用できそうな人にも、声をかけ..."| union_nice_replies
  union_ask_alone -->|"「俺一人の意見です」"| union_solo_failure
  union_ask_alone -->|"「また来ます」と、答えずに部屋..."| union_preparation_meeting
  union_nice_replies -->|"返事は待たず、三人で日曜に集ま..."| union_preparation_meeting
  union_nice_replies -->|"五人の返事を、もう少し待つ"| union_info_leak
  union_preparation_meeting -->|"三人の給与明細を集めて、明日、..."| union_ask_total
  union_preparation_meeting -->|"専務に、先に話しておく"| union_senmu_listens
  union_preparation_meeting -->|"三人で、組合の作り方を調べる"| union_registration_process
  union_ask_total -->|"「持ち帰って読みます」と、紙を..."| union_small_print
  union_ask_total -->|"名前を書いて、計算してから出直..."| union_legal_mistake
  union_small_print -->|"返事はしないで、組合の作り方を..."| union_registration_process
  union_small_print -->|"この紙のことを、専務に話しに行..."| union_senmu_listens
  union_senmu_listens -->|"「同期と、後輩です」と答える"| union_crushed_early
  union_senmu_listens -->|"「みんな困っています」とだけ答..."| union_registration_process
  union_registration_process -->|"後輩がもたない。規約はあとにし..."| informal_group_failure
  union_registration_process -->|"規約を作り終えてから、会社に知..."| form_union_three
  form_union_three -->|"すぐに、残業代の団体交渉を申し..."| company_union_busting
  form_union_three -->|"空気が落ち着くまで、少し待つ"| union_quiet_weeks
  union_quiet_weeks -->|"話を聞いてもらえるなら、いった..."| union_dissolution
  union_quiet_weeks -->|"解散はせず、日を決めて団体交渉..."| company_union_busting
  company_union_busting -->|"二度と後輩を呼び出さないよう、..."| union_future_talk
  company_union_busting -->|"言われたことを、日付と一緒に三..."| union_member_wavering
  union_future_talk -->|"何も言い返さず、手帳に今の言葉..."| union_member_wavering
  union_future_talk -->|"「もう一度言ってください」と、..."| union_behind_desk
  union_behind_desk -->|"「あいつに謝れ」と、胸ぐらをつ..."| violent_confrontation
  union_behind_desk -->|"「今の言葉を、書きます」と、手..."| union_member_wavering
  union_member_wavering -->|"「二人の気持ちで決めていい」と..."| union_up_to_you
  union_member_wavering -->|"「どうして組合を作ったんだっけ..."| gather_union_evidence
  union_member_wavering -->|"「受けるふりをして、会社の考え..."| union_failed_bluff
  union_up_to_you -->|"「いてほしい。でも、決めるのは..."| gather_union_evidence
  union_up_to_you -->|"「無理に付き合わせて、悪かった..."| union_split
  union_failed_bluff -->|"「次は、もっとうまくやってくれ..."| union_internal_conflict
  union_failed_bluff -->|"「頼んだ俺が悪い」"| gather_union_evidence
  gather_union_evidence -->|"三人で、自分の手元にある記録を..."| union_legal_support
  gather_union_evidence -->|"二人を危ない目にあわせないよう..."| union_night_copy
  union_night_copy -->|"次はいつ見られるか分からない。..."| evidence_discovered
  union_night_copy -->|"ここまでにして、足りない分は三..."| union_legal_support
  union_legal_support -->|"弁護士に払う金はない。三人だけ..."| union_day_before
  union_legal_support -.->|"「欲しいけど、断ろう」と言って..."| union_ready_paper
  union_legal_support -.->|"「欲しいけど、断ろう」と言って..."| demand_overtime_pay
  union_day_before -.->|"こちらも弁護士に見せてから、返..."| union_ready_paper
  union_day_before -.->|"こちらも弁護士に見せてから、返..."| demand_overtime_pay
  union_day_before -->|"揉め続けるよりはいい。5万円で..."| weak_union_settlement
  union_ready_paper -->|"「では、この日付より前の分から..."| first_negotiation_tactics
  union_ready_paper -->|"「許可も何も、残れと言ったのは..."| union_he_said
  demand_overtime_pay -->|"「残れと言ったのは、部長です」..."| union_he_said
  demand_overtime_pay -->|"何も言い返さず、明細を渡して「..."| union_read_payslip
  union_he_said -->|"「認めるまで、次の話には進みま..."| union_bargaining_breakdown
  union_he_said -->|"「では、記録を見てください」と..."| first_negotiation_tactics
  union_read_payslip -.->|"「先に、会社の勤怠表と見比べて..."| union_same_numbers
  union_read_payslip -->|"「分割でもいいので、全額払って..."| union_smiling_promise
  union_read_payslip -->|"「次までに、払える額を出してく..."| union_same_amount
  union_read_payslip -->|"「赤字だと分かる資料を見せてく..."| company_divide_strategy
  first_negotiation_tactics -.->|"「先に、会社の勤怠表と見比べて..."| union_same_numbers
  first_negotiation_tactics -->|"「分割でもいいので、全額払って..."| union_smiling_promise
  first_negotiation_tactics -->|"「次までに、払える額を出してく..."| union_same_amount
  first_negotiation_tactics -->|"「赤字だと分かる資料を見せてく..."| company_divide_strategy
  union_same_numbers -->|"「時間を認めるなら、いくら払え..."| union_same_amount
  union_same_numbers -->|"「赤字の話を聞かせてください」..."| cut_executive_pay
  union_smiling_promise -->|"「書類を見てから、お返事します..."| company_divide_strategy
  union_smiling_promise -->|"「ありがとうございます」と頭を..."| union_verbal_promise
  union_same_amount -->|"後輩を休ませたい。ここで決める"| weak_union_settlement
  union_same_amount -->|"「三人で決めたことだ。最後まで..."| company_divide_strategy
  company_divide_strategy -->|"抗議して、今日の交渉を打ち切る"| union_bargaining_breakdown
  company_divide_strategy -->|"三人一緒でなければ受けない、と..."| cut_executive_pay
  cut_executive_pay -->|"「今の発言も、記録に残してくだ..."| recording_evidence_timing
  cut_executive_pay -->|"休憩を取って、三人で録音を聞き..."| union_recording_power
  union_recording_power -->|"払わなければ公開する、と会社に..."| evidence_backfire
  union_recording_power -->|"録音は弁護士に預けて、交渉に戻..."| recording_evidence_timing
  recording_evidence_timing -->|"「なかったことにする代わりに、..."| union_boss_first
  recording_evidence_timing -->|"「なかったことにはしません。未..."| negotiation_final_stage
  recording_evidence_timing -.->|"「人事部長の言葉も、ここにあり..."| union_notebook_line
  union_notebook_line -->|"「それも書類に入れてください。..."| negotiation_final_stage
  union_notebook_line -->|"「後輩に謝ってください。お金の..."| union_bargaining_breakdown
  union_boss_first -->|"「では、全額を払ってください」"| negotiation_final_stage
  union_boss_first -->|"「部長が先です。金額は、そのあ..."| union_bargaining_breakdown
  negotiation_final_stage -->|"休憩をもらって、弁護士の意見を..."| union_safe_answer
  negotiation_final_stage -->|"「三人で考えさせてください」と..."| union_way_home
  negotiation_final_stage -->|"「その条件は、受けられません」"| win_overtime_pay
  union_safe_answer -->|"「三人のほかの人は、どうなりま..."| win_overtime_pay
  union_safe_answer -->|"「安全なほうで、お願いします」"| small_union_success
  union_way_home -->|"「三人で始めたことだ。三人で終..."| small_union_success
  union_way_home -->|"「俺たちも、少し前までは何も言..."| win_overtime_pay
  win_overtime_pay -->|"声をかけてくれた人から、順に会..."| union_expansion_planning
  win_overtime_pay -->|"まだ知らない人にも届くように、..."| premature_expansion
  union_expansion_planning -->|"20人いれば、会社も無視できな..."| union_six_hands
  union_expansion_planning -->|"まだ待つ。このまま一人ずつ増や..."| union_step_in
  union_six_hands -->|"全員が残れるほうを選び、今回は..."| union_step_in
  union_six_hands -->|"やると言ってくれた六人で、仕事..."| union_six_strike
  union_step_in -->|"労働委員会に、組合への嫌がらせ..."| company_reform_negotiation
  union_step_in -->|"俺だけで済むなら、黙って座って..."| management_resistance
  management_resistance -->|"「抜けても大丈夫です」と伝え、..."| company_reform_negotiation
  management_resistance -->|"「家族のためにも、残ったほうが..."| union_right_argument
  management_resistance -->|"これ以上は巻き込めない。三人の..."| small_union_success
  union_right_argument -->|"「分かっているなら、どうして抜..."| union_internal_conflict
  union_right_argument -->|"「すみません。先に、困っている..."| company_reform_negotiation
  company_reform_negotiation -->|"「みんな待っています。残業も土..."| union_poster_reform
  company_reform_negotiation -->|"「最初は残業から。土曜と飲み会..."| company_wide_union

  %% スタイルクラスの適用
  class start start
  class parting_and_cry_then_jobhunt,receive_settlement_money,company_wide_union goodEnding
  class work_alone_suffer,thirty_minutes_condition,mental_breakdown,health_breakdown,punch_boss,patience_hired,another_black_company,told_junior_to_endure,job_search_burnout,interview_complaint,bragged_offer,under_ashtray,resignation_dragged,apologized_on_knees,snatched_phone,left_junior_behind,incompetent_lawyer,lawyer_initial_consultation_bad,lawyer_refuses_case,lawyer_white_days,deleted_mail,empty_desk,client_lawyer_conflict,intimidation_success,lawyer_negotiation_breakdown,quick_low_settlement,rushed_signature,unfair_contract_terms,judgment_too_late,moderate_improvement_ending,transfer_regret,evidence_discovered,union_solo_failure,union_info_leak,union_legal_mistake,union_crushed_early,informal_group_failure,violent_confrontation,union_dissolution,union_split,union_internal_conflict,weak_union_settlement,union_verbal_promise,evidence_backfire,premature_expansion,union_six_strike,small_union_success,union_bargaining_breakdown,union_poster_reform badEnding
```

## 凡例

- 🟦 **青色**: スタートシーン
- 🟢 **緑色**: グッドエンド
- 🔴 **赤色**: バッドエンド
- ⚪ **灰色（点線）**: 到達不可能なシーン
- ◇ **ひし形**: 分岐点（複数の選択肢）
- ▭ **長方形**: 通常シーン
- ┈ **点線の矢印**: 前に通った場面によって出る選択肢
