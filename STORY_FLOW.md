# ブラック企業からの脱出 - ストーリーフローチャート

> このドキュメントは自動生成されています。
> 生成コマンド: `npm run story:build`

## ストーリー統計

- **総シーン数**: 138
- **到達可能シーン数**: 138
- **到達不可能シーン数**: 0
- **総エンディング数**: 40
  - グッドエンド: 3 (到達可能: 3)
  - バッドエンド: 37 (到達可能: 37)

## エンディング一覧

### グッドエンド

- ✅ **労働組合で会社改革成功** (`company_wide_union`)
- ✅ **転職成功で新たな人生へ** (`parting_and_cry_then_jobhunt`)
- ✅ **弁護士による和解成功** (`receive_settlement_money`)

### バッドエンド

- ✅ **窓の明かりの、内側** (`another_black_company`)
- ✅ **怒る相手を間違えた** (`client_lawyer_conflict`)
- ✅ **切り札の使い方を間違える** (`evidence_backfire`)
- ✅ **証拠集めがバレて退職勧告** (`evidence_discovered`)
- ✅ **過労で体調崩して強制退職** (`health_breakdown`)
- ✅ **払えたのは、それだけだった** (`incompetent_lawyer`)
- ✅ **名前を言えなかった組合** (`informal_group_failure`)
- ✅ **期限を過ぎていく夜** (`intimidation_success`)
- ✅ **もう、おかしいと思わない** (`job_search_burnout`)
- ✅ **勝訴、払う相手なし** (`judgment_too_late`)
- ✅ **話せば分かる、と言われて** (`lawyer_initial_consultation_bad`)
- ✅ **怒鳴ったのは、一度だけ** (`lawyer_negotiation_breakdown`)
- ✅ **大したことじゃないんですが** (`lawyer_refuses_case`)
- ✅ **逃げ切った、ひとりで** (`left_junior_behind`)
- ✅ **報復で精神を病んで退職** (`mental_breakdown`)
- ✅ **中途半端な改善で妥協** (`moderate_improvement_ending`)
- ✅ **拙速な拡大で管理職の反撃** (`premature_expansion`)
- ✅ **守るために残った席で** (`promised_raise`)
- ✅ **衝動的暴行で人生破綻** (`punch_boss`)
- ✅ **一晩、500円** (`quick_low_settlement`)
- ✅ **日付を書き直した退職届** (`resignation_dragged`)
- ✅ **小さな成功に満足して全社改革を放棄** (`small_union_success`)
- ✅ **後輩を見捨てる** (`thirty_minutes_condition`)
- ✅ **「そのうち慣れるよ」** (`told_junior_to_endure`)
- ✅ **改善された職場を手放して後悔** (`transfer_regret`)
- ✅ **11ページ目の一文** (`unfair_contract_terms`)
- ✅ **話し合いの席を失う** (`union_bargaining_breakdown`)
- ✅ **会社に先手を打たれて組合潰される** (`union_crushed_early`)
- ✅ **会社の圧力に屈して組合解散** (`union_dissolution`)
- ✅ **情報漏洩で組合が潰される** (`union_info_leak`)
- ✅ **内部対立で組合崩壊** (`union_internal_conflict`)
- ✅ **法的知識不足で組合活動失敗** (`union_legal_mistake`)
- ✅ **一人で抱え込み組合が成立せず空回り** (`union_solo_failure`)
- ✅ **組合分裂で孤立無援** (`union_split`)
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
  refuse_boss_task{"部長の顔から、笑いが消えた。  「……ふ"}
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
  work_alone_suffer["過労で限界に達する"]
  thirty_minutes_condition["後輩を見捨てる"]
  mental_breakdown["報復で精神を病んで退職"]
  start{"ここは片田舎のとある会社。8時出社で20"}
  consider_job_change{"このところずっと脳内にちらついていた。で"}
  consult_senmu{"「専務に相談〜？ あいつ何もしてくれない"}
  awkward_smile{"聞こえないフリをして、画面を見つめ続ける"}
  sarcastic_reply{"「えらく長い休憩でしたね」  思わず口か"}
  run_away_quickly{"「待てよ！」  背中で怒鳴り声を聞きなが"}
  leave_on_time{"17時。いつもの数人が、当たり前のように"}
  leave_confidently{"部長が後ろで何か言っていたが、聞こえない"}
  eat_overtime_bread{"コンビニで買った残業パンを食べながら、黙"}
  taxi_home{"終電がなくなった。タクシーで帰るしかない"}
  complain_to_colleague{"「部長、本当にひどいよな」  「自分は1"}
  joint_job_hunting{"同期と一緒に、転職活動を始めることにした"}
  procrastinate{"履歴書を書いて、休みを取って、面接に行っ"}
  accept_overtime_daily{"残業は当たり前。そう思うことにしたら、少"}
  health_breakdown["過労で体調崩して強制退職"]
  punch_boss["衝動的暴行で人生破綻"]
  job_hunt_start{"職務経歴書の画面を開いて、手が止まった。"}
  paid_leave_request{"「有休？ 理由は」  「私用です」  「"}
  job_hunt_in_secret{"23時に会社を出て、帰ってから書類を書く"}
  agent_meeting{"エージェントの担当者は、よく笑う人だった"}
  first_interview{"平日の昼間に、会社の外にいる。それだけで"}
  interview_rehearsed{"「……新しいことに、挑戦したいと思いまし"}
  interview_rejected{"不採用のメールは、次の日に届いた。  会"}
  quick_offer{"話は、驚くほど早く進んだ。  「内定です"}
  offer_withdrawn{"「そこまで細かい方だと、うちには合わない"}
  interview_honest{"「これが、今の会社の残業代です」  明細"}
  offer_hesitation{"返事の期限は、1週間。  3日目の夕方、"}
  boss_finds_out{"「面接〜？」  部長は、部屋中に聞こえる"}
  junior_confession{"また一本、電車が出ていった。始業まで、あ"}
  job_hunt_together{"日曜の昼、ファミレスで、後輩と履歴書を見"}
  stand_up_together{"「面接〜？ 二人そろって？」  部長は笑"}
  covered_for_junior{"後輩を送り出し、自分の面接は、次の日の昼"}
  resignation_day{"「なんだこれは」  部長は、退職届に触ろ"}
  job_search_burnout["もう、おかしいと思わない"]
  another_black_company["窓の明かりの、内側"]
  promised_raise["守るために残った席で"]
  walk_home_last_day{"2週間後、最後の日。後輩と一緒に、歩いて"}
  resignation_dragged["日付を書き直した退職届"]
  left_junior_behind["逃げ切った、ひとりで"]
  told_junior_to_endure["「そのうち慣れるよ」"]
  consult_lawyer_first{"弁護士に頼む。言葉にすると、急に大ごとに"}
  research_lawyers{"昼休みのたびに、携帯で調べた。残業代の相"}
  lawyer_initial_consultation{"弁護士は、給与明細を長いこと見ていた。 "}
  evidence_collection_phase{"「働いた時間が分かるものを集めてください"}
  lawyer_strategy_meeting_rushed{"机に並べると、思ったより少なかった。領収"}
  lawyer_strategy_meeting{"弁護士が、計算した紙を差し出した。  一"}
  lawyer_group_negotiation{"帰り道、二人に話した。  同期は、しばら"}
  lawyer_demanding_negotiation{"後輩が書いた紙を添えて、会社に請求書を送"}
  lawyer_individual_negotiation{"弁護士の名前が入った封筒が、会社に届いた"}
  lawyer_listen_first{"「30万円、今日お支払いできます」  人"}
  company_initial_response{"会社の弁護士から、書面が届いた。  「残"}
  negotiation_pressure_tactics{"申し立てた次の週、俺の席は、部屋の一番奥"}
  leave_while_fighting{"「辞めても、請求は続けられます」  弁護"}
  labor_tribunal{"裁判所の部屋は、思っていたより狭かった。"}
  lawyer_low_settlement{"「はい」「23時10分です」「その日も残"}
  settlement_amount_negotiation{"断った同期が、飲み会のたびに標的になった"}
  ask_for_apology{"「はっ？ なんで俺が」  部長は、本当に"}
  lawyer_demand_full_amount{"話し合いはまとまらず、裁判になった。  "}
  company_counteroffer{"合意の書類は、12ページあった。これに署"}
  settlement_agreement_review{"弁護士の指が、11ページ目で止まった。 "}
  receive_settlement_money["弁護士による和解成功"]
  incompetent_lawyer["払えたのは、それだけだった"]
  lawyer_initial_consultation_bad["話せば分かる、と言われて"]
  lawyer_refuses_case["大したことじゃないんですが"]
  client_lawyer_conflict["怒る相手を間違えた"]
  lawyer_negotiation_breakdown["怒鳴ったのは、一度だけ"]
  intimidation_success["期限を過ぎていく夜"]
  quick_low_settlement["一晩、500円"]
  unfair_contract_terms["11ページ目の一文"]
  judgment_too_late["勝訴、払う相手なし"]
  labor_inspection{"労働基準監督署の窓口は、思っていたより静"}
  plan_anonymous_report{"匿名申告について考えることにした。  署"}
  gather_evidence_carefully{"慎重に証拠を集めることにした。  ・給与"}
  gather_evidence_with_colleague{"同期に証拠集めを手伝ってもらうことにした"}
  report_with_minimal_evidence{"給与明細だけで申告することにした。  「"}
  gather_more_evidence{"さらに追加で証拠を集めることにした。  "}
  multi_person_report{"複数人での申告で力を強めることにした。 "}
  rush_evidence_submission{"追加の証拠をすぐに労働基準監督署に送るこ"}
  submit_evidence_report{"十分な証拠を集めて申告書を提出した。  "}
  wait_investigation_results{"労働基準監督署の調査が進んだ。  2週間"}
  continue_improved_company{"改善された会社で、しばらく働き続けること"}
  moderate_improvement_ending["中途半端な改善で妥協"]
  transfer_regret["改善された職場を手放して後悔"]
  evidence_discovered["証拠集めがバレて退職勧告"]
  union_route{"「労働組合とか、ないのかなあ」  「うち"}
  research_union{"組合は、二人いれば作れる。役所への届け出"}
  union_member_recruitment{"給湯室で、同期と後輩に話した。  「組合"}
  union_preparation_meeting{"日曜の昼、ファミレスに三人で集まった。本"}
  union_registration_process{"日曜のたびに集まって、ひと月かけて勉強し"}
  form_union_three{"俺と、同期と、後輩。三人で労働組合を作っ"}
  company_union_busting{"交渉を申し入れた次の日、後輩が人事部に呼"}
  union_member_wavering{"次の週、同期が給湯室で言った。  「主任"}
  gather_union_evidence{"ファミレスの机に、三人の給与明細を並べた"}
  union_legal_support{"退社の時刻。深夜に送ったメール。タクシー"}
  demand_overtime_pay{"団体交渉の日が来た。  会議室の向かいに"}
  first_negotiation_tactics{"4月3日、23時12分。4月4日、22時"}
  company_divide_strategy{"資料は出てこないまま、休憩になった。  "}
  cut_executive_pay{"「赤字なら、役員の報酬は減らしたんですか"}
  recording_evidence_timing{"二回目の交渉に、部長はいなかった。  「"}
  negotiation_final_stage{"「全額、お支払いします」  人事部長が言"}
  win_overtime_pay{"長い沈黙のあと、専務が言った。  「……"}
  union_expansion_planning{"昼休みに一人ずつ会った。話を聞くだけの日"}
  management_resistance{"部長が、違う部署の部長を廊下で問い詰めて"}
  company_reform_negotiation{"労働委員会は、組合への嫌がらせがあったか"}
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
  evidence_backfire["切り札の使い方を間違える"]
  premature_expansion["拙速な拡大で管理職の反撃"]
  small_union_success["小さな成功に満足して全社改革を放棄"]
  union_bargaining_breakdown["話し合いの席を失う"]

  %% エッジの定義
  talk_to_boss_comment_break -->|"「これ」を見る"| receive_document_task
  talk_to_boss_comment_break -->|"「自分の仕事が、まだ終わってい..."| refuse_boss_task
  talk_to_boss_ignore -->|"「これ」を見る"| receive_document_task
  talk_to_boss_ignore -->|"「暇ではないです」"| refuse_boss_task
  receive_document_task -->|"「わかりました……」"| accept_task_reluctantly
  receive_document_task -->|"「なぜ今日中なんですか？」"| ask_boss_why
  receive_document_task -->|"「無理です」"| refuse_boss_task
  ask_boss_why -->|"「……わかりました」"| accept_task_reluctantly
  ask_boss_why -->|"「やっぱり無理です」"| refuse_boss_task
  refuse_boss_task -->|"手帳を持って、弁護士に相談する"| consult_lawyer_first
  refuse_boss_task -->|"一人では勝てない。労働組合の作..."| research_union
  refuse_boss_task -->|"労働基準監督署に相談する"| labor_inspection
  accept_task_reluctantly -->|"よし殴ろう"| punch_boss
  accept_task_reluctantly -->|"適当に笑って誤魔化す"| laugh_off_and_work
  accept_task_reluctantly -->|"無視して仕事に戻る"| ignore_age_remark
  laugh_off_and_work -->|"後輩の手も借りよう"| ask_junior_for_help
  laugh_off_and_work -->|"同期の手も借りよう"| ask_colleague_for_help
  laugh_off_and_work -->|"けど、一人でやるしかない"| work_alone_suffer
  ignore_age_remark -->|"後輩の手を借りよう"| ask_junior_for_help
  ignore_age_remark -->|"誰も巻き込めない。一人でやろう"| work_alone_suffer
  ask_junior_for_help -->|"後輩と二人で仕上げる"| work_with_junior
  ask_junior_for_help -->|"同期にも声をかける"| ask_colleague_for_help
  ask_junior_for_help -->|"やっぱり悪い。一人でやることに..."| work_alone_suffer
  ask_colleague_for_help -->|"三人で仕上げる"| work_with_junior
  ask_colleague_for_help -->|"やっぱり二人には帰ってもらう"| work_alone_suffer
  work_with_junior -->|"断固として断る"| refuse_boss_task
  work_with_junior -->|"仕方なく付き合う"| attend_drinking_with_boss
  work_with_junior -->|"「30分だけなら」と条件をつけ..."| thirty_minutes_condition
  attend_drinking_with_boss -->|"反論する"| refuse_boss_task
  attend_drinking_with_boss -->|"黙って聞く"| listen_silently_to_lecture
  attend_drinking_with_boss -->|"席を立つ"| mental_breakdown
  listen_silently_to_lecture -->|"「お互い頑張ろうな」"| parting_and_cry_then_jobhunt
  listen_silently_to_lecture -->|"「こんな会社もう嫌だ」"| tell_junior_the_truth
  listen_silently_to_lecture -->|"「いや、こんな会社辞めた方がい..."| tell_junior_to_quit
  tell_junior_the_truth -->|"「一緒に転職活動しようか」"| job_hunt_together
  tell_junior_the_truth -->|"「二人で、労基に相談してみるか..."| labor_inspection
  tell_junior_to_quit -->|"「……俺も、辞めるよ」"| job_hunt_together
  tell_junior_to_quit -->|"「俺はいいんだよ」と笑う"| health_breakdown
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
  leave_confidently -->|"残してきた仕事が気になって、会..."| eat_overtime_bread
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
  job_hunt_start -->|"有給休暇を申請する"| paid_leave_request
  job_hunt_start -->|"誰にも言わず、深夜に書類を書く"| job_hunt_in_secret
  job_hunt_start -->|"転職エージェントに頼る"| agent_meeting
  paid_leave_request -->|"「それでも、休みます」"| first_interview
  paid_leave_request -->|"「……やっぱり、いいです」"| job_hunt_in_secret
  paid_leave_request -->|"「面接に行くんです」と、正直に..."| boss_finds_out
  job_hunt_in_secret -->|"隣に座って、後輩の話を聞く"| junior_confession
  job_hunt_in_secret -->|"今は自分のことに集中し、本命の..."| first_interview
  job_hunt_in_secret -->|"眠る時間を削って、応募の数を増..."| job_search_burnout
  agent_meeting -->|"その会社に応募してもらう"| quick_offer
  agent_meeting -->|"譲れない条件を紙に書き、別の会..."| first_interview
  first_interview -->|"練習したとおりに答える"| interview_rehearsed
  first_interview -->|"鞄から、明細を取り出す"| interview_honest
  interview_rehearsed -->|"鞄から、明細を取り出す"| interview_honest
  interview_rehearsed -->|"「それだけです」と言い張る"| interview_rejected
  interview_rejected -->|"話を聞いてみる"| quick_offer
  interview_rejected -->|"もう疲れた。応募をやめる"| job_search_burnout
  quick_offer -->|"承諾する"| another_black_company
  quick_offer -->|"働く条件を、書面で出してほしい..."| offer_withdrawn
  offer_withdrawn -->|"次の面接では、本当のことを話す"| interview_honest
  offer_withdrawn -->|"案内のメールを、消す"| job_search_burnout
  interview_honest -->|"受けると返事をして、退職届を書..."| resignation_day
  interview_honest -->|"同期と後輩の顔が浮かび、返事を..."| offer_hesitation
  offer_hesitation -->|"主任になって、二人を守る"| promised_raise
  offer_hesitation -->|"「いえ、辞めます」と、退職届を..."| resignation_day
  boss_finds_out -->|"「すみませんでした」と謝る"| job_search_burnout
  boss_finds_out -->|"「面接には行きます」と告げる"| first_interview
  boss_finds_out -->|"同期の録音を持って、弁護士を探..."| consult_lawyer_first
  junior_confession -->|"「慣れてない。一緒に転職活動し..."| job_hunt_together
  junior_confession -->|"「大丈夫。そのうち慣れるよ」"| told_junior_to_endure
  job_hunt_together -->|"「俺が二人分やります」と手を挙..."| covered_for_junior
  job_hunt_together -->|"「二人とも、面接があります」と..."| stand_up_together
  stand_up_together -->|"自分も鞄を持ち、面接に向かう"| first_interview
  stand_up_together -->|"後輩だけを行かせて、自分は残る"| covered_for_junior
  covered_for_junior -->|"束をそのままにして、面接へ向か..."| interview_honest
  covered_for_junior -->|"これだけ終わらせてから、と椅子..."| health_breakdown
  resignation_day -->|"退職届を机に置き、最後の日まで..."| walk_home_last_day
  resignation_day -->|"「後任が決まるまでなら」と言っ..."| resignation_dragged
  walk_home_last_day -->|"「お互い頑張ろうな」"| parting_and_cry_then_jobhunt
  walk_home_last_day -->|"何も言えずに、背を向ける"| left_junior_behind
  consult_lawyer_first -->|"時間をかけて、労働問題に詳しい..."| research_lawyers
  consult_lawyer_first -->|"今の自分に払える、いちばん安い..."| incompetent_lawyer
  consult_lawyer_first -->|"知り合いが薦めてくれた弁護士に..."| lawyer_initial_consultation_bad
  research_lawyers -->|"その事務所に、相談を申し込む"| lawyer_initial_consultation
  research_lawyers -->|"やはり費用が怖い。安い事務所に..."| incompetent_lawyer
  lawyer_initial_consultation -->|"時間がかかっても、最初から全部..."| evidence_collection_phase
  lawyer_initial_consultation -->|"「大したことじゃないんですが」..."| lawyer_refuses_case
  evidence_collection_phase -->|"ひと月続けて、毎日書く"| lawyer_strategy_meeting
  evidence_collection_phase -->|"早く始めたい。今あるものだけ持..."| lawyer_strategy_meeting_rushed
  evidence_collection_phase -->|"念のため、会社の勤怠の記録も写..."| evidence_discovered
  lawyer_strategy_meeting_rushed -->|"ひと月かけて、メモと領収書を集..."| lawyer_strategy_meeting
  lawyer_strategy_meeting_rushed -->|"これ以上は待てない。このまま請..."| lawyer_individual_negotiation
  lawyer_strategy_meeting -->|"自分一人の名前で、会社に請求す..."| lawyer_individual_negotiation
  lawyer_strategy_meeting -->|"請求する前に、同期と後輩に打ち..."| lawyer_group_negotiation
  lawyer_strategy_meeting -->|"「お金より、部長を辞めさせてく..."| client_lawyer_conflict
  lawyer_group_negotiation -->|"後輩に、見たことを書いてもらう"| lawyer_demanding_negotiation
  lawyer_group_negotiation -->|"気持ちだけ受け取って、一人で請..."| lawyer_individual_negotiation
  lawyer_demanding_negotiation -->|"弁護士を通して、後輩への扱いを..."| company_initial_response
  lawyer_demanding_negotiation -->|"「もうやめます」と、弁護士に電..."| intimidation_success
  lawyer_individual_negotiation -->|"「弁護士を通してください」と答..."| company_initial_response
  lawyer_individual_negotiation -->|"話だけなら、と会議室へ行く"| lawyer_listen_first
  lawyer_individual_negotiation -->|"「ふざけるな」と、部長に言い返..."| lawyer_negotiation_breakdown
  lawyer_listen_first -->|"30万円で、名前を書く"| quick_low_settlement
  lawyer_listen_first -->|"書類を持ち帰って、弁護士に見せ..."| company_initial_response
  company_initial_response -->|"労働審判を申し立てる"| negotiation_pressure_tactics
  company_initial_response -->|"裁判所は怖い。30万円で終わり..."| quick_low_settlement
  negotiation_pressure_tactics -->|"されたことを手帳に書きながら、..."| labor_tribunal
  negotiation_pressure_tactics -->|"会社を辞めて、外から争う"| leave_while_fighting
  negotiation_pressure_tactics -->|"「取り下げます」と答える"| intimidation_success
  leave_while_fighting -->|"節約しながら、審判の日を待つ"| labor_tribunal
  leave_while_fighting -->|"貯金が尽きる前に、30万円で終..."| quick_low_settlement
  labor_tribunal -->|"「断れませんでした」と、覚えて..."| settlement_amount_negotiation
  labor_tribunal -->|"感情は出さず、時刻と金額だけを..."| lawyer_low_settlement
  labor_tribunal -->|"「嘘をつくな」と、部長に詰め寄..."| lawyer_negotiation_breakdown
  lawyer_low_settlement -->|"部屋に戻り、もう一度話をさせて..."| settlement_amount_negotiation
  lawyer_low_settlement -->|"これ以上は話せない。30万円を..."| quick_low_settlement
  settlement_amount_negotiation -->|"お金で区切りをつける。その案で..."| company_counteroffer
  settlement_amount_negotiation -->|"「一言だけ、謝ってもらえません..."| ask_for_apology
  settlement_amount_negotiation -->|"案を断る。全額と、責任を認めさ..."| lawyer_demand_full_amount
  ask_for_apology -->|"謝罪を受け取り、解決の案で進め..."| company_counteroffer
  ask_for_apology -->|"謝られても足りない。裁判で白黒..."| lawyer_demand_full_amount
  lawyer_demand_full_amount -->|"和解に応じる"| company_counteroffer
  lawyer_demand_full_amount -->|"判決が出るまで続ける"| judgment_too_late
  company_counteroffer -->|"電話を切って、弁護士と一行ずつ..."| settlement_agreement_review
  company_counteroffer -->|"早く終わらせたい。その場で「お..."| unfair_contract_terms
  settlement_agreement_review -->|"額が下がっても、一文を外しても..."| receive_settlement_money
  settlement_agreement_review -->|"お金のほうが大事だ。このまま署..."| unfair_contract_terms
  labor_inspection -->|"一人では心細い。仲間を集めて、..."| form_union_three
  labor_inspection -->|"自分の分を取り返すため、弁護士..."| consult_lawyer_first
  labor_inspection -->|"名前を伏せて申告できないか、聞..."| plan_anonymous_report
  plan_anonymous_report -->|"証拠を集める"| gather_evidence_carefully
  plan_anonymous_report -->|"給与明細だけで申告する"| report_with_minimal_evidence
  plan_anonymous_report -->|"同期にも証拠集めを手伝ってもら..."| gather_evidence_with_colleague
  gather_evidence_carefully -->|"申告書を提出する"| submit_evidence_report
  gather_evidence_carefully -->|"さらに追加で証拠を集める"| gather_more_evidence
  gather_evidence_carefully -->|"証拠集めがバレてしまう"| evidence_discovered
  gather_evidence_with_colleague -->|"申告書を提出する"| submit_evidence_report
  gather_evidence_with_colleague -->|"複数人で申告の力を強める"| multi_person_report
  gather_evidence_with_colleague -->|"複数人での証拠集めがバレてしま..."| evidence_discovered
  report_with_minimal_evidence -->|"追加の証拠をすぐに送る"| rush_evidence_submission
  report_with_minimal_evidence -->|"調査の進行を見守る"| wait_investigation_results
  gather_more_evidence -->|"完全な証拠とともに申告"| submit_evidence_report
  gather_more_evidence -->|"同僚と共に複数人で申告"| multi_person_report
  multi_person_report -->|"この機会に労働組合を正式に結成"| form_union_three
  multi_person_report -->|"自分の分を取り返すため、弁護士..."| consult_lawyer_first
  multi_person_report -->|"調査結果だけで満足する"| moderate_improvement_ending
  rush_evidence_submission -->|"是正勧告を見守る"| continue_improved_company
  rush_evidence_submission -->|"弁護士に依頼して慰謝料請求"| consult_lawyer_first
  rush_evidence_submission -->|"労働組合を結成する"| form_union_three
  submit_evidence_report -->|"会社の改善状況を見守る"| continue_improved_company
  submit_evidence_report -->|"払われなかった分を取り返すため..."| consult_lawyer_first
  submit_evidence_report -->|"この機会に転職活動を始める"| first_interview
  wait_investigation_results -->|"弁護士に依頼して個人で戦う"| consult_lawyer_first
  wait_investigation_results -->|"この程度の改善で満足する"| moderate_improvement_ending
  continue_improved_company -->|"今の改善で十分だと、ここで区切..."| moderate_improvement_ending
  continue_improved_company -->|"安定した今のうちに、より良い会..."| transfer_regret
  union_route -->|"それでも、作り方を調べてみる"| research_union
  union_route -->|"会社を変えるより、自分が移る道..."| job_hunt_start
  union_route -->|"まず、外の窓口である労基署に聞..."| labor_inspection
  research_union -->|"信頼できる人に、声をかける"| union_member_recruitment
  research_union -->|"巻き込む怖さが勝ち、一人で会社..."| job_hunt_start
  research_union -->|"労基署で、会社のしていることを..."| labor_inspection
  union_member_recruitment -->|"まず、この三人だけで始める"| union_preparation_meeting
  union_member_recruitment -->|"三人では心細い。会社中に声をか..."| union_info_leak
  union_member_recruitment -->|"やっぱり二人は巻き込めない。一..."| union_solo_failure
  union_preparation_meeting -->|"組合の作り方を、きちんと勉強す..."| union_registration_process
  union_preparation_meeting -->|"勉強は後回しにして、明日すぐ会..."| union_legal_mistake
  union_preparation_meeting -->|"専務に、先に話を通しておく"| union_crushed_early
  union_registration_process -->|"規約を作り、組合ができたことを..."| form_union_three
  union_registration_process -->|"規約はまだだが、要求だけ先に伝..."| informal_group_failure
  union_registration_process -->|"知らせるのは後にして、こっそり..."| union_info_leak
  form_union_three -->|"残業代について、団体交渉を申し..."| company_union_busting
  form_union_three -->|"怖くなって、組合をやめようと言..."| union_dissolution
  company_union_busting -->|"日付と言われたことを、三人で記..."| union_member_wavering
  company_union_busting -->|"怒って、人事部長の部屋に向かう"| violent_confrontation
  company_union_busting -->|"後輩を守るために、組合を解散す..."| union_dissolution
  union_member_wavering -->|"なぜ組合を作ったのか、三人でも..."| gather_union_evidence
  union_member_wavering -->|"「受けたほうがいいよ」と言う"| union_split
  union_member_wavering -->|"「裏切るのか」と責める"| union_internal_conflict
  gather_union_evidence -->|"三人で手分けして、記録を集める"| union_legal_support
  gather_union_evidence -->|"二人を危ない目にあわせず、一人..."| evidence_discovered
  gather_union_evidence -->|"明細があれば十分だ。すぐ交渉に..."| union_legal_mistake
  union_legal_support -->|"こちらも、労働問題に詳しい弁護..."| demand_overtime_pay
  union_legal_support -->|"お金がかかる。三人だけで交渉に..."| union_legal_mistake
  union_legal_support -->|"5万円で、終わりにする"| weak_union_settlement
  demand_overtime_pay -->|"記録を並べ、一日ずつ説明する"| first_negotiation_tactics
  demand_overtime_pay -->|"「ふざけるな」と怒鳴る"| union_bargaining_breakdown
  demand_overtime_pay -->|"気圧されて、「半分でもいいです..."| weak_union_settlement
  first_negotiation_tactics -->|"「本当に払えないのか、資料を見..."| company_divide_strategy
  first_negotiation_tactics -->|"「では、払える分だけでいいです..."| weak_union_settlement
  company_divide_strategy -->|"三人一緒でなければ受けない、と..."| cut_executive_pay
  company_divide_strategy -->|"「もらっておけよ」と、後輩に言..."| union_split
  company_divide_strategy -->|"「もう話すことはない」と席を立..."| union_bargaining_breakdown
  cut_executive_pay -->|"「今の発言も、記録に残します」..."| recording_evidence_timing
  cut_executive_pay -->|"「これ、ネットに流しますよ」と..."| evidence_backfire
  cut_executive_pay -->|"「やれるもんならやってみろ」と..."| union_bargaining_breakdown
  recording_evidence_timing -->|"なかったことにはせず、未払い分..."| negotiation_final_stage
  recording_evidence_timing -->|"今のうちに、慰謝料も部長のクビ..."| union_bargaining_breakdown
  negotiation_final_stage -->|"「その条件は、受けられません」"| win_overtime_pay
  negotiation_final_stage -->|"三人のために、条件を受け入れる"| small_union_success
  win_overtime_pay -->|"一人ずつ会って、話を聞く"| union_expansion_planning
  win_overtime_pay -->|"勢いに乗って、全社員にメールを..."| premature_expansion
  win_overtime_pay -->|"「俺たちは、もう終わったので」..."| small_union_success
  union_expansion_planning -->|"このまま、一人ずつ増やしていく"| management_resistance
  union_expansion_planning -->|"もう十分だ。明日、全員で仕事を..."| premature_expansion
  management_resistance -->|"労働委員会に、組合への嫌がらせ..."| company_reform_negotiation
  management_resistance -->|"「ここで抜けるのは裏切りだ」と..."| union_internal_conflict
  management_resistance -->|"新しい人には抜けてもらい、三人..."| small_union_success
  company_reform_negotiation -->|"残業、土曜出勤、飲み会。順番と..."| company_wide_union
  company_reform_negotiation -->|"「来月までに全部変えろ。でなけ..."| union_bargaining_breakdown

  %% スタイルクラスの適用
  class start start
  class parting_and_cry_then_jobhunt,receive_settlement_money,company_wide_union goodEnding
  class work_alone_suffer,thirty_minutes_condition,mental_breakdown,health_breakdown,punch_boss,job_search_burnout,another_black_company,promised_raise,resignation_dragged,left_junior_behind,told_junior_to_endure,incompetent_lawyer,lawyer_initial_consultation_bad,lawyer_refuses_case,client_lawyer_conflict,lawyer_negotiation_breakdown,intimidation_success,quick_low_settlement,unfair_contract_terms,judgment_too_late,moderate_improvement_ending,transfer_regret,evidence_discovered,union_solo_failure,union_info_leak,union_legal_mistake,union_crushed_early,informal_group_failure,violent_confrontation,union_dissolution,union_split,union_internal_conflict,weak_union_settlement,evidence_backfire,premature_expansion,small_union_success,union_bargaining_breakdown badEnding
```

## 凡例

- 🟦 **青色**: スタートシーン
- 🟢 **緑色**: グッドエンド
- 🔴 **赤色**: バッドエンド
- ⚪ **灰色（点線）**: 到達不可能なシーン
- ◇ **ひし形**: 分岐点（複数の選択肢）
- ▭ **長方形**: 通常シーン
