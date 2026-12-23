# ブラック企業からの脱出 - ストーリーフローチャート

> このドキュメントは自動生成されています。
> 生成コマンド: `npm run story:build`

## ストーリー統計

- **総シーン数**: 146
- **到達可能シーン数**: 146
- **到達不可能シーン数**: 0
- **総エンディング数**: 39
  - グッドエンド: 3 (到達可能: 3)
  - バッドエンド: 36 (到達可能: 36)

## エンディング一覧

### グッドエンド

- ✅ **労働組合で会社改革成功** (`company_wide_union`)
- ✅ **転職成功で新たな人生へ** (`parting_and_cry_then_jobhunt`)
- ✅ **弁護士による和解成功** (`receive_settlement_money`)

### バッドエンド

- ✅ **窓の明かりの、内側** (`another_black_company`)
- ✅ **弁護士と対立して契約解除** (`client_lawyer_conflict`)
- ✅ **切り札の使い方を間違える** (`evidence_backfire`)
- ✅ **証拠集めがバレて退職勧告** (`evidence_discovered`)
- ✅ **過労で体調崩して強制退職** (`health_breakdown`)
- ✅ **無能な弁護士で大損失** (`incompetent_lawyer`)
- ✅ **名前を言えなかった組合** (`informal_group_failure`)
- ✅ **会社の脅迫に屈して低額和解** (`intimidation_success`)
- ✅ **もう、おかしいと思わない** (`job_search_burnout`)
- ✅ **専門外の弁護士で失敗** (`lawyer_initial_consultation_bad`)
- ✅ **交渉破裂で退職勧告** (`lawyer_negotiation_breakdown`)
- ✅ **準備不足で弁護士に受任拒否される** (`lawyer_refuses_case`)
- ✅ **逃げ切った、ひとりで** (`left_junior_behind`)
- ✅ **報復で精神を病んで退職** (`mental_breakdown`)
- ✅ **中途半端な改善で妥協** (`moderate_improvement_ending`)
- ✅ **拙速な拡大で管理職の反撃** (`premature_expansion`)
- ✅ **守るために残った席で** (`promised_raise`)
- ✅ **衝動的暴行で人生破綻** (`punch_boss`)
- ✅ **安易な妥協で大幅に損をする** (`quick_low_settlement`)
- ✅ **日付を書き直した退職届** (`resignation_dragged`)
- ✅ **小さな成功に満足して全社改革を放棄** (`small_union_success`)
- ✅ **後輩を見捨てる** (`thirty_minutes_condition`)
- ✅ **「そのうち慣れるよ」** (`told_junior_to_endure`)
- ✅ **改善された職場を手放して後悔** (`transfer_regret`)
- ✅ **契約書の不利な条項を見落とす** (`unfair_contract_terms`)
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
  research_lawyers{"労働問題専門の弁護士事務所を慎重にリサー"}
  lawyer_initial_consultation{"弁護士事務所を訪れた。落ち着いた雰囲気の"}
  evidence_collection_phase{"弁護士「まずは徹底的に証拠を集めましょう"}
  lawyer_strategy_meeting{"1ヶ月後、十分な証拠を集めて再び弁護士事"}
  lawyer_strategy_meeting_rushed{"2週間で集めた証拠を弁護士に見せた。  "}
  lawyer_group_negotiation{"弁護士に団体交渉を依頼することにした。 "}
  lawyer_individual_negotiation{"弁護士「会社に内容証明郵便で、未払い残業"}
  company_initial_response{"弁護士を交えた正式な交渉が始まった。  "}
  labor_tribunal{"会社が和解額を渋り、交渉は平行線をたどっ"}
  negotiation_pressure_tactics{"交渉が進む中、会社側が圧力をかけてきた。"}
  settlement_amount_negotiation{"脅迫を記録したことで、会社側の態度が軟化"}
  company_counteroffer{"弁護士「この金額で合意しましょう。これ以"}
  settlement_agreement_review{"和解契約書が届いた。  弁護士「署名の前"}
  lawyer_demanding_negotiation{"強気で全面的な改善を要求することにした。"}
  lawyer_gradual_plan{"段階的改善案を提示することにした。  弁"}
  lawyer_listen_first{"会社の最初の提案を聞くことにした。  会"}
  lawyer_demand_full_amount{"全額請求を貫くことにした。  弁護士「未"}
  lawyer_litigation_threat{"裁判を辞さない姿勢を見せて交渉することに"}
  lawyer_accept_compromise{"会社の妥協案を軸に進めることにした。  "}
  lawyer_push_further{"さらに厳しい条件を要求することにした。 "}
  lawyer_gradual_success{"段階的改善を受け入れることにした。  第"}
  lawyer_set_deadlines{"各段階の期限を明記させることにした。  "}
  follow_lawyer_advice{"弁護士の指示で交渉を進めることにした。 "}
  assert_own_demands{"自分の主張を強く出すことにした。  「こ"}
  lawyer_additional_claim{"是正勧告だけでは終わらせない。正式に弁護"}
  lawyer_low_settlement{"低額の和解を受け入れることにした。  こ"}
  lawyer_low_settlement_accept{"低額の和解金を受け取った。  「少ないけ"}
  receive_settlement_money["弁護士による和解成功"]
  lawyer_negotiation_breakdown["交渉破裂で退職勧告"]
  incompetent_lawyer["無能な弁護士で大損失"]
  lawyer_refuses_case["準備不足で弁護士に受任拒否される"]
  lawyer_initial_consultation_bad["専門外の弁護士で失敗"]
  client_lawyer_conflict["弁護士と対立して契約解除"]
  intimidation_success["会社の脅迫に屈して低額和解"]
  quick_low_settlement["安易な妥協で大幅に損をする"]
  unfair_contract_terms["契約書の不利な条項を見落とす"]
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
  monitor_company_improvement{"会社の改善状況を監視することにした。  "}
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
  research_lawyers -->|"実績重視で初回相談に行く"| lawyer_initial_consultation
  research_lawyers -->|"やはり費用が惜しくなり、安い事..."| incompetent_lawyer
  lawyer_initial_consultation -->|"詳細に状況を説明し証拠も見せる"| evidence_collection_phase
  lawyer_initial_consultation -->|"曖昧な説明だけにする"| lawyer_refuses_case
  lawyer_initial_consultation -->|"感情的に訴える"| lawyer_initial_consultation_bad
  evidence_collection_phase -->|"1ヶ月かけて徹底的に証拠収集"| lawyer_strategy_meeting
  evidence_collection_phase -->|"2週間で基本的な証拠のみ"| lawyer_strategy_meeting_rushed
  evidence_collection_phase -->|"すぐに交渉開始してほしい"| quick_low_settlement
  lawyer_strategy_meeting -->|"弁護士の戦略に完全に従う"| lawyer_individual_negotiation
  lawyer_strategy_meeting -->|"自分の意見を強く主張する"| client_lawyer_conflict
  lawyer_strategy_meeting -->|"弁護士にすべてを任せて交渉に進..."| lawyer_individual_negotiation
  lawyer_strategy_meeting_rushed -->|"この条件のまま交渉を開始する"| lawyer_individual_negotiation
  lawyer_strategy_meeting_rushed -->|"やはり不安なので、追加で証拠を..."| gather_more_evidence
  lawyer_group_negotiation -->|"強気で全面的な改善を要求"| lawyer_demanding_negotiation
  lawyer_group_negotiation -->|"段階的改善案を提示"| lawyer_gradual_plan
  lawyer_group_negotiation -->|"会社の最初の提案を聞く"| lawyer_listen_first
  lawyer_individual_negotiation -->|"追加証拠を冷静に提示"| company_initial_response
  lawyer_individual_negotiation -->|"感情的に反論する"| lawyer_negotiation_breakdown
  lawyer_individual_negotiation -->|"引き下がって妥協する"| quick_low_settlement
  company_initial_response -->|"ひるまず粘り強く交渉を続ける"| labor_tribunal
  company_initial_response -->|"提示された額で早期に和解してし..."| quick_low_settlement
  labor_tribunal -->|"弁護士とともに証拠を示して堂々..."| negotiation_pressure_tactics
  labor_tribunal -->|"場の空気に飲まれて会社の提示額..."| quick_low_settlement
  negotiation_pressure_tactics -->|"脅迫として記録し交渉継続"| settlement_amount_negotiation
  negotiation_pressure_tactics -->|"怖くなって妥協する"| intimidation_success
  negotiation_pressure_tactics -->|"激怒して交渉打ち切り"| lawyer_negotiation_breakdown
  settlement_amount_negotiation -->|"弁護士と相談して妥当な金額で合..."| company_counteroffer
  settlement_amount_negotiation -->|"すぐに会社の提示額で受け入れる"| quick_low_settlement
  settlement_amount_negotiation -->|"絶対に満額を譲らない"| lawyer_negotiation_breakdown
  company_counteroffer -->|"弁護士と一緒に契約書を精査"| settlement_agreement_review
  company_counteroffer -->|"ざっと読んで即座に署名"| unfair_contract_terms
  company_counteroffer -->|"契約に不満で拒否する"| lawyer_negotiation_breakdown
  settlement_agreement_review -->|"弁護士と一条ずつ精査し、納得し..."| receive_settlement_money
  settlement_agreement_review -->|"早く終わらせたくて確認を切り上..."| unfair_contract_terms
  lawyer_demanding_negotiation -->|"会社の妥協案を受け入れる"| lawyer_accept_compromise
  lawyer_demanding_negotiation -->|"さらに厳しい条件を要求する"| lawyer_push_further
  lawyer_gradual_plan -->|"段階的改善を受け入れる"| lawyer_gradual_success
  lawyer_gradual_plan -->|"各段階の期限を明記させる"| lawyer_set_deadlines
  lawyer_listen_first -->|"弁護士の指示で交渉を進める"| follow_lawyer_advice
  lawyer_listen_first -->|"自分の主張を強く出す"| assert_own_demands
  lawyer_demand_full_amount -->|"弁護士に正式な交渉を一任して詰..."| company_initial_response
  lawyer_demand_full_amount -->|"それでも足りないと最後までゴネ..."| lawyer_negotiation_breakdown
  lawyer_litigation_threat -->|"弁護士に正式な交渉を一任する"| company_initial_response
  lawyer_litigation_threat -->|"さらに交渉を続ける"| lawyer_demand_full_amount
  lawyer_accept_compromise -->|"弁護士に正式な交渉を一任して詰..."| company_initial_response
  lawyer_accept_compromise -->|"ここで打ち切って転職活動を始め..."| first_interview
  lawyer_accept_compromise -->|"改善された会社で働き続ける"| continue_improved_company
  lawyer_push_further -->|"最終提案を受け入れる"| lawyer_accept_compromise
  lawyer_push_further -->|"裁判を決行する"| lawyer_litigation_threat
  lawyer_gradual_success -->|"ここで戦いを終える"| moderate_improvement_ending
  lawyer_gradual_success -->|"改善の進捗を監視し続ける"| monitor_company_improvement
  lawyer_set_deadlines -->|"改善の進捗を確認する"| lawyer_gradual_success
  lawyer_set_deadlines -->|"毎月の監視体制を整える"| monitor_company_improvement
  lawyer_set_deadlines -->|"期限を待つ間に転職も検討"| first_interview
  follow_lawyer_advice -->|"弁護士に正式な交渉を一任して詰..."| company_initial_response
  follow_lawyer_advice -->|"改善された会社に残る"| continue_improved_company
  assert_own_demands -->|"低額の和解を受け入れる"| lawyer_low_settlement
  assert_own_demands -->|"交渉を打ち切る"| lawyer_negotiation_breakdown
  lawyer_additional_claim -->|"弁護士に交渉を一任して進める"| lawyer_individual_negotiation
  lawyer_additional_claim -->|"焦って自分から会社に金額を提示..."| quick_low_settlement
  lawyer_low_settlement -->|"低額の和解金を受け取る"| lawyer_low_settlement_accept
  lawyer_low_settlement -->|"納得できず、交渉を打ち切ってし..."| lawyer_negotiation_breakdown
  lawyer_low_settlement -->|"諦めてこれで終わりにする"| lawyer_low_settlement_accept
  lawyer_low_settlement_accept -->|"転職活動を本格的に始める"| first_interview
  lawyer_low_settlement_accept -->|"改善された会社に残る"| continue_improved_company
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
  multi_person_report -->|"弁護士を立てて団体交渉"| lawyer_group_negotiation
  multi_person_report -->|"調査結果だけで満足する"| moderate_improvement_ending
  rush_evidence_submission -->|"是正勧告を見守る"| continue_improved_company
  rush_evidence_submission -->|"弁護士に依頼して慰謝料請求"| consult_lawyer_first
  rush_evidence_submission -->|"労働組合を結成する"| form_union_three
  submit_evidence_report -->|"会社の改善状況を見守る"| continue_improved_company
  submit_evidence_report -->|"弁護士を雇って追加請求する"| lawyer_additional_claim
  submit_evidence_report -->|"この機会に転職活動を始める"| first_interview
  wait_investigation_results -->|"弁護士に依頼して個人で戦う"| consult_lawyer_first
  wait_investigation_results -->|"この程度の改善で満足する"| moderate_improvement_ending
  monitor_company_improvement -->|"この成果で妥協する"| moderate_improvement_ending
  monitor_company_improvement -->|"せっかくの改善を捨てて転職に踏..."| transfer_regret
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
  class work_alone_suffer,thirty_minutes_condition,mental_breakdown,health_breakdown,punch_boss,job_search_burnout,another_black_company,promised_raise,resignation_dragged,left_junior_behind,told_junior_to_endure,lawyer_negotiation_breakdown,incompetent_lawyer,lawyer_refuses_case,lawyer_initial_consultation_bad,client_lawyer_conflict,intimidation_success,quick_low_settlement,unfair_contract_terms,moderate_improvement_ending,transfer_regret,evidence_discovered,union_solo_failure,union_info_leak,union_legal_mistake,union_crushed_early,informal_group_failure,violent_confrontation,union_dissolution,union_split,union_internal_conflict,weak_union_settlement,evidence_backfire,premature_expansion,small_union_success,union_bargaining_breakdown badEnding
```

## 凡例

- 🟦 **青色**: スタートシーン
- 🟢 **緑色**: グッドエンド
- 🔴 **赤色**: バッドエンド
- ⚪ **灰色（点線）**: 到達不可能なシーン
- ◇ **ひし形**: 分岐点（複数の選択肢）
- ▭ **長方形**: 通常シーン
