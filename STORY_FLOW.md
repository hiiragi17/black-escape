# ブラック企業からの脱出 - ストーリーフローチャート

> このドキュメントは自動生成されています。
> 生成コマンド: `npm run story:build`

## ストーリー統計

- **総シーン数**: 136
- **到達可能シーン数**: 136
- **到達不可能シーン数**: 0
- **総エンディング数**: 38
  - グッドエンド: 3 (到達可能: 3)
  - バッドエンド: 35 (到達可能: 35)

## エンディング一覧

### グッドエンド

- ✅ **労働組合で会社改革成功** (`company_wide_union`)
- ✅ **転職成功で新たな人生へ** (`parting_and_cry_then_jobhunt`)
- ✅ **弁護士による和解成功** (`receive_settlement_money`)

### バッドエンド

- ✅ **窓の明かりの、内側** (`another_black_company`)
- ✅ **弁護士と対立して契約解除** (`client_lawyer_conflict`)
- ✅ **証拠提示のタイミングミスで逆効果** (`evidence_backfire`)
- ✅ **証拠集めがバレて退職勧告** (`evidence_discovered`)
- ✅ **倒れても、会社は回る** (`health_breakdown`)
- ✅ **無能な弁護士で大損失** (`incompetent_lawyer`)
- ✅ **非公式グループで団体交渉権なし** (`informal_group_failure`)
- ✅ **会社の脅迫に屈して低額和解** (`intimidation_success`)
- ✅ **もう、おかしいと思わない** (`job_search_burnout`)
- ✅ **専門外の弁護士で失敗** (`lawyer_initial_consultation_bad`)
- ✅ **交渉破裂で退職勧告** (`lawyer_negotiation_breakdown`)
- ✅ **準備不足で弁護士に受任拒否される** (`lawyer_refuses_case`)
- ✅ **逃げ切った、ひとりで** (`left_junior_behind`)
- ✅ **降りられない駅** (`mental_breakdown`)
- ✅ **中途半端な改善で妥協** (`moderate_improvement_ending`)
- ✅ **拙速な拡大で管理職の反撃** (`premature_expansion`)
- ✅ **守るために残った席で** (`promised_raise`)
- ✅ **衝動的暴行で人生破綻** (`punch_boss`)
- ✅ **安易な妥協で大幅に損をする** (`quick_low_settlement`)
- ✅ **日付を書き直した退職届** (`resignation_dragged`)
- ✅ **小さな成功に満足して全社改革を放棄** (`small_union_success`)
- ✅ **6時間眠れた夜** (`thirty_minutes_condition`)
- ✅ **「頑張ろう」の行き先** (`told_junior_to_endure`)
- ✅ **改善された職場を手放して後悔** (`transfer_regret`)
- ✅ **契約書の不利な条項を見落とす** (`unfair_contract_terms`)
- ✅ **会社に先手を打たれて組合潰される** (`union_crushed_early`)
- ✅ **会社の圧力に屈して組合解散** (`union_dissolution`)
- ✅ **情報漏洩で組合が潰される** (`union_info_leak`)
- ✅ **内部対立で組合崩壊** (`union_internal_conflict`)
- ✅ **法的知識不足で組合活動失敗** (`union_legal_mistake`)
- ✅ **一人で抱え込み組合が成立せず空回り** (`union_solo_failure`)
- ✅ **組合分裂で孤立無援** (`union_split`)
- ✅ **暴力沙汰で解雇・刑事事件化** (`violent_confrontation`)
- ✅ **不利な和解で組合の威信失墜** (`weak_union_settlement`)
- ✅ **誰にも頼まなかった夜** (`work_alone_suffer`)

## フローチャート

```mermaid
graph TD

  %% スタイル定義
  classDef goodEnding fill:#4ade80,stroke:#22c55e,stroke-width:3px,color:#000
  classDef badEnding fill:#f87171,stroke:#ef4444,stroke-width:3px,color:#000
  classDef unreachable fill:#9ca3af,stroke:#6b7280,stroke-width:2px,color:#fff,stroke-dasharray: 5 5
  classDef start fill:#60a5fa,stroke:#3b82f6,stroke-width:3px,color:#000

  talk_to_boss_comment_break{"「ちょうどいいところに来た」  黒田部長"}
  talk_to_boss_ignore{"部長は、しばらく俺の顔を見ていた。  「"}
  receive_document_task{"受け取った束は、見た目より重かった。  "}
  refuse_boss_task{"部長の顔から、表情が消えた。  「……ふ"}
  accept_task_reluctantly{"「助かるよ」と、部長は俺の肩に手を置いた"}
  laugh_off_and_work{"「はは、頑張ります」  部長は満足そうに"}
  ask_junior_for_help{"「もちろんです」と、小野寺は俺が言い終わ"}
  ask_colleague_for_help{"佐伯は天井を見上げて、長い息を吐いた。 "}
  work_with_junior{"束がなくなったのは、日付が変わったあとだ"}
  attend_drinking_with_boss{"「俺が若い頃はな」が、三回目に入った。 "}
  listen_silently_to_lecture{"店を出ると、空が白くなり始めていた。始発"}
  work_alone_suffer["誰にも頼まなかった夜"]
  thirty_minutes_condition["6時間眠れた夜"]
  mental_breakdown["降りられない駅"]
  start{"ここは片田舎のとある会社。定時は17時。"}
  consider_job_change{"入社して3年目。転職には早すぎる気もする"}
  awkward_smile{"「すみません。何でもないです」  自分で"}
  sarcastic_reply{"言ってから、部屋が静かになったことに気づ"}
  run_away_quickly{"背中で名前を呼ばれた。振り返らなかった。"}
  leave_on_time{"17時ちょうどに、パソコンの画面が暗くな"}
  leave_confidently{"外は、まだ明るかった。  商店街の惣菜屋"}
  eat_overtime_bread{"夕飯は、コンビニのパンだった。袋を開ける"}
  taxi_home{"タクシー代は自腹だった。残業代の、何十倍"}
  complain_to_colleague{"「部長、また三浦さんの名前出してさ」  "}
  joint_job_hunting{"翌日の昼、佐伯は弁当のふたを閉めたまま言"}
  procrastinate{"今月が終わったら考えよう。そう決めると、"}
  accept_overtime_daily{"働き続けることにした。そう決めた人間は、"}
  health_breakdown["倒れても、会社は回る"]
  punch_boss["衝動的暴行で人生破綻"]
  job_hunt_start{"職務経歴書の画面を開いて、手が止まった。"}
  paid_leave_request{"申請書を見て、黒田部長は長いこと黙ってい"}
  job_hunt_in_secret{"帰宅してから書類を書き、3時に送信して、"}
  agent_meeting{"エージェントの担当者は、よく笑う人だった"}
  first_interview{"面接の部屋は静かで、窓が大きかった。  "}
  quick_offer{"内定の電話は、驚くほど早く来た。  「ぜ"}
  offer_withdrawn{"「そこまで細かい方だと、うちには合わない"}
  interview_honest{"「これが、今の会社の残業代です」  明細"}
  offer_hesitation{"返事の期限は、1週間。  3日目の夕方、"}
  boss_finds_out{"「面接」と、部長はくり返した。  「この"}
  junior_confession{"駅の外のベンチに、並んで座った。始業まで"}
  job_hunt_together{"週に一度、駅裏のファミレスで、小野寺と履"}
  covered_for_junior{"小野寺を送り出し、朝まで二人分の仕事をし"}
  resignation_day{"「受け取れないな」  黒田部長は、退職届"}
  parting_and_cry_then_jobhunt["転職成功で新たな人生へ"]
  job_search_burnout["もう、おかしいと思わない"]
  another_black_company["窓の明かりの、内側"]
  promised_raise["守るために残った席で"]
  resignation_dragged["日付を書き直した退職届"]
  left_junior_behind["逃げ切った、ひとりで"]
  told_junior_to_endure["「頑張ろう」の行き先"]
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
  union_route{"「組合？」佐伯は声を落とした。「うちには"}
  research_union{"組合は、特別な人でなくても作れるらしい。"}
  union_member_recruitment{"労働組合を作るには、信頼できるメンバーが"}
  union_preparation_meeting{"3人で密かに準備会議を開いた。喫茶店の奥"}
  union_registration_process{"労働法を勉強し、組合規約を作成した。  "}
  form_union_three{"正式に労働組合を結成した！  労働基準監"}
  company_union_busting{"人事部長が組合員を個別に呼び出し始めた。"}
  union_member_wavering{"不当労働行為を記録していたところ、さらに"}
  gather_union_evidence{"「みんな、冷静に考えよう。会社は俺たちを"}
  union_legal_support{"証拠を集めたが、法的な知識が不足している"}
  demand_overtime_pay{"ついに団体交渉の日が来た。  労働組合側"}
  first_negotiation_tactics{"弁護士「労働基準法第37条に基づき、時間"}
  company_divide_strategy{"休憩時間、人事部長が後輩を別室に呼び出し"}
  cut_executive_pay{"「赤字経営なら、まず役員報酬を削減すべき"}
  recording_evidence_timing{"交渉は膠着状態に。会社は一部支払いでお茶"}
  negotiation_final_stage{"録音証拠の威力は絶大だった。  会社側弁"}
  win_overtime_pay{"ついに残業代全額の支払いを勝ち取った！ "}
  union_expansion_planning{"他部署に慎重にアプローチした。  営業部"}
  management_resistance{"管理職たちが組合拡大に激しく抵抗し始めた"}
  company_reform_negotiation{"労基署と連携し、不当労働行為として正式に"}
  company_wide_union["労働組合で会社改革成功"]
  union_solo_failure["一人で抱え込み組合が成立せず空回り"]
  union_info_leak["情報漏洩で組合が潰される"]
  union_legal_mistake["法的知識不足で組合活動失敗"]
  union_crushed_early["会社に先手を打たれて組合潰される"]
  informal_group_failure["非公式グループで団体交渉権なし"]
  violent_confrontation["暴力沙汰で解雇・刑事事件化"]
  union_dissolution["会社の圧力に屈して組合解散"]
  union_split["組合分裂で孤立無援"]
  union_internal_conflict["内部対立で組合崩壊"]
  weak_union_settlement["不利な和解で組合の威信失墜"]
  evidence_backfire["証拠提示のタイミングミスで逆効果"]
  premature_expansion["拙速な拡大で管理職の反撃"]
  small_union_success["小さな成功に満足して全社改革を放棄"]

  %% エッジの定義
  talk_to_boss_comment_break -->|"黙って束を受け取る"| receive_document_task
  talk_to_boss_comment_break -->|"「残業の申請をさせてください」..."| refuse_boss_task
  talk_to_boss_ignore -->|"付箋をはがさず、束を受け取る"| receive_document_task
  talk_to_boss_ignore -->|"「これは、嫌がらせですか」と聞..."| refuse_boss_task
  receive_document_task -->|"「わかりました」と答える"| accept_task_reluctantly
  receive_document_task -->|"「できません」と答える"| refuse_boss_task
  refuse_boss_task -->|"手帳を持って、弁護士に相談する"| consult_lawyer_first
  refuse_boss_task -->|"一人にされないために、組合の作..."| research_union
  refuse_boss_task -->|"国の窓口である、労基署に行く"| labor_inspection
  accept_task_reluctantly -->|"塊を飲み込んで、席に戻る"| laugh_off_and_work
  accept_task_reluctantly -->|"飲み込めずに、胸ぐらをつかむ"| punch_boss
  laugh_off_and_work -->|"小野寺に、手を貸してほしいと頼..."| ask_junior_for_help
  laugh_off_and_work -->|"佐伯に、手を貸してほしいと頼む"| ask_colleague_for_help
  laugh_off_and_work -->|"誰にも頼まず、一人で始める"| work_alone_suffer
  ask_junior_for_help -->|"このまま二人で仕上げる"| work_with_junior
  ask_junior_for_help -->|"佐伯にも声をかける"| ask_colleague_for_help
  ask_junior_for_help -->|"「やっぱり帰れ」と、束を取り返..."| work_alone_suffer
  ask_colleague_for_help -->|"佐伯を先に帰し、小野寺と仕上げ..."| work_with_junior
  ask_colleague_for_help -->|"二人とも帰して、残りを引き受け..."| work_alone_suffer
  work_with_junior -->|"小野寺を一人にはできない。付い..."| attend_drinking_with_boss
  work_with_junior -->|"「30分だけなら」と条件をつけ..."| thirty_minutes_condition
  attend_drinking_with_boss -->|"朝まで黙って、やり過ごす"| listen_silently_to_lecture
  attend_drinking_with_boss -->|"小野寺の腕を取り、店を出る"| refuse_boss_task
  attend_drinking_with_boss -->|"小野寺に向く言葉を、全部自分で..."| mental_breakdown
  listen_silently_to_lecture -->|"「違う。一緒に、ここを出よう」"| job_hunt_together
  listen_silently_to_lecture -->|"「そうだよ」と、困ったように笑..."| told_junior_to_endure
  listen_silently_to_lecture -->|"答えられず、週明けも黙って働く"| health_breakdown
  start -->|"机の下で、求人サイトを開く"| consider_job_change
  start -->|"明細を引き出しにしまい、仕事に..."| procrastinate
  start -->|"組合でもあれば、と佐伯に話して..."| union_route
  consider_job_change -->|"画面を伏せて、笑ってごまかす"| awkward_smile
  consider_job_change -->|"「三浦さんは、続けすぎたんだと..."| sarcastic_reply
  consider_job_change -->|"握った拳を、振り上げる"| punch_boss
  awkward_smile -->|"今日だけは、定時で帰る"| leave_on_time
  awkward_smile -->|"残りの仕事を片づける"| eat_overtime_bread
  awkward_smile -->|"給湯室に佐伯を呼び出す"| complain_to_colleague
  sarcastic_reply -->|"「冗談です」と頭を下げる"| awkward_smile
  sarcastic_reply -->|"目をそらさずに、次の言葉を待つ"| talk_to_boss_ignore
  sarcastic_reply -->|"鞄をつかんで、部屋を出る"| run_away_quickly
  run_away_quickly -->|"署名せず、紙の写しをもらって専..."| consult_lawyer_first
  run_away_quickly -->|"署名して、次の仕事を探し始める"| job_hunt_start
  run_away_quickly -->|"署名して、明日もいつもどおり出..."| mental_breakdown
  leave_on_time -->|"「お先に」と言って、帰る"| leave_confidently
  leave_on_time -->|"鞄を置いて、伝票を半分もらう"| eat_overtime_bread
  leave_confidently -->|"明細を持って、労働基準監督署へ..."| labor_inspection
  leave_confidently -->|"ベンチで、履歴書を書き始める"| job_hunt_start
  leave_confidently -->|"小野寺の顔が浮かび、会社へ引き..."| eat_overtime_bread
  eat_overtime_bread -->|"終電を逃すまで、付き合う"| taxi_home
  eat_overtime_bread -->|"自販機の前で、佐伯と話す"| complain_to_colleague
  eat_overtime_bread -->|"部長に手招きされ、席を立つ"| talk_to_boss_comment_break
  taxi_home -->|"今夜のうちに、転職サイトに登録..."| job_hunt_start
  taxi_home -->|"会社と話し合う方法を、調べてみ..."| research_union
  taxi_home -->|"考えるのをやめて、目を閉じる"| procrastinate
  complain_to_colleague -->|"「一緒に、次を探さないか」と誘..."| joint_job_hunting
  complain_to_colleague -->|"「二人で、会社に言えないかな」..."| research_union
  complain_to_colleague -->|"何も言わず、一人で動くことに決..."| job_hunt_start
  joint_job_hunting -->|"佐伯の言葉に甘えて、転職活動を..."| job_hunt_start
  joint_job_hunting -->|"佐伯を置いては行けない。もう少..."| procrastinate
  joint_job_hunting -->|"残る人のために、この会社を変え..."| research_union
  procrastinate -->|"波風を立てず、このまま働き続け..."| accept_overtime_daily
  procrastinate -->|"明細を6枚とも開けて、転職サイ..."| job_hunt_start
  procrastinate -->|"佐伯と小野寺に、声をかけてみる"| research_union
  accept_overtime_daily -->|"今の山を越えたら、病院に行く"| health_breakdown
  accept_overtime_daily -->|"ここを離れる準備を始める"| job_hunt_start
  accept_overtime_daily -->|"明細と検査結果を持って、労基署..."| labor_inspection
  job_hunt_start -->|"有給休暇を申請する"| paid_leave_request
  job_hunt_start -->|"誰にも言わず、深夜に書類を書く"| job_hunt_in_secret
  job_hunt_start -->|"転職エージェントに頼る"| agent_meeting
  paid_leave_request -->|"「それでも、休みます」と言って..."| first_interview
  paid_leave_request -->|"申請書を返してもらう"| job_hunt_in_secret
  paid_leave_request -->|"面接に行くのだと、正直に話す"| boss_finds_out
  job_hunt_in_secret -->|"会社へ向かう足を止めて、小野寺..."| junior_confession
  job_hunt_in_secret -->|"今は自分のことに集中し、本命の..."| first_interview
  job_hunt_in_secret -->|"眠る時間を削って、応募の数を増..."| job_search_burnout
  agent_meeting -->|"その会社に応募してもらう"| quick_offer
  agent_meeting -->|"譲れない条件を紙に書き、別の会..."| first_interview
  first_interview -->|"練習したとおりに答える"| quick_offer
  first_interview -->|"鞄から、明細を取り出す"| interview_honest
  quick_offer -->|"ここより悪い場所はないはずだと..."| another_black_company
  quick_offer -->|"働く条件を、書面で出してほしい..."| offer_withdrawn
  offer_withdrawn -->|"次の面接では、本当のことを話す"| interview_honest
  offer_withdrawn -->|"案内のメールを、消す"| job_search_burnout
  interview_honest -->|"受けると返事をして、退職届を書..."| resignation_day
  interview_honest -->|"佐伯と小野寺の顔が浮かび、返事..."| offer_hesitation
  offer_hesitation -->|"主任になって、中から守る"| promised_raise
  offer_hesitation -->|"「お世話になりました」と、退職..."| resignation_day
  boss_finds_out -->|"「すみませんでした」と謝り、目..."| job_search_burnout
  boss_finds_out -->|"「面接には行きます」と告げる"| first_interview
  boss_finds_out -->|"佐伯の録音を持って、弁護士を探..."| consult_lawyer_first
  junior_confession -->|"「慣れてない。一緒に、ここを出..."| job_hunt_together
  junior_confession -->|"「俺も同じだ。もう少しだけ頑張..."| told_junior_to_endure
  job_hunt_together -->|"「俺が二人分やります」と手を挙..."| covered_for_junior
  job_hunt_together -->|"「二人とも、面接があります」と..."| boss_finds_out
  covered_for_junior -->|"束をそのままにして、面接へ向か..."| interview_honest
  covered_for_junior -->|"これだけ終わらせてから、と椅子..."| health_breakdown
  resignation_day -->|"退職届を机に置き、小野寺の席へ..."| parting_and_cry_then_jobhunt
  resignation_day -->|"退職届を机に置き、誰の顔も見ず..."| left_junior_behind
  resignation_day -->|"「後任が決まるまでなら」と答え..."| resignation_dragged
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
  research_union -->|"信頼できる人に、一人ずつ声をか..."| union_member_recruitment
  research_union -->|"巻き込む怖さが勝ち、一人で会社..."| job_hunt_start
  research_union -->|"労基署で、会社のしていることを..."| labor_inspection
  union_member_recruitment -->|"信頼できる3人だけで始める"| union_preparation_meeting
  union_member_recruitment -->|"すぐに大人数を集めて力を見せる"| union_info_leak
  union_member_recruitment -->|"一人で始めるのが一番安全"| union_solo_failure
  union_preparation_meeting -->|"労働法の勉強会を開く"| union_registration_process
  union_preparation_meeting -->|"勉強は後回し、すぐに行動"| union_legal_mistake
  union_preparation_meeting -->|"会社に事前相談して認めてもらう"| union_crushed_early
  union_registration_process -->|"正式に労働組合として登録する"| form_union_three
  union_registration_process -->|"非公式なグループのまま進める"| informal_group_failure
  union_registration_process -->|"登録は後回しにして先に行動"| company_union_busting
  form_union_three -->|"様子を見る"| company_union_busting
  form_union_three -->|"すぐに団体交渉を申し入れる"| company_union_busting
  company_union_busting -->|"不当労働行為として詳細に記録す..."| union_member_wavering
  company_union_busting -->|"怒って人事部長に詰め寄る"| violent_confrontation
  company_union_busting -->|"怖くなって組合を解散する"| union_dissolution
  union_member_wavering -->|"冷静に組合の意義を説明する"| gather_union_evidence
  union_member_wavering -->|"『昇進を受けていいよ』と勧める"| union_split
  union_member_wavering -->|"感情的に『裏切り者！』と非難"| union_internal_conflict
  gather_union_evidence -->|"組合員全員で組織的に証拠収集"| union_legal_support
  gather_union_evidence -->|"自分一人で証拠を集める"| evidence_discovered
  gather_union_evidence -->|"証拠なしですぐ交渉開始"| union_legal_mistake
  union_legal_support -->|"労働組合専門の弁護士に依頼"| demand_overtime_pay
  union_legal_support -->|"自力で法律を解釈して進める"| union_legal_mistake
  union_legal_support -->|"費用をケチって一般の弁護士"| weak_union_settlement
  demand_overtime_pay -->|"弁護士同席で冷静に法的根拠を説..."| first_negotiation_tactics
  demand_overtime_pay -->|"感情的に怒りをぶつける"| lawyer_negotiation_breakdown
  demand_overtime_pay -->|"低い金額から交渉開始する"| weak_union_settlement
  first_negotiation_tactics -->|"会社の分断工作を警戒する"| company_divide_strategy
  first_negotiation_tactics -->|"交渉を続行する"| company_divide_strategy
  company_divide_strategy -->|"団結を守り、個別交渉を拒否"| cut_executive_pay
  company_divide_strategy -->|"『個別交渉してもいいよ』と言う"| union_split
  company_divide_strategy -->|"強硬姿勢で即座に交渉打ち切り"| lawyer_negotiation_breakdown
  cut_executive_pay -->|"交渉が膠着した時まで待つ"| recording_evidence_timing
  cut_executive_pay -->|"今すぐ録音を提示して優位に立つ"| evidence_backfire
  cut_executive_pay -->|"録音を隠したまま交渉継続"| union_legal_mistake
  recording_evidence_timing -->|"この機会に冷静に全額支払いを要..."| negotiation_final_stage
  recording_evidence_timing -->|"勢いに任せて慰謝料まで一気に上..."| lawyer_negotiation_breakdown
  negotiation_final_stage -->|"満額の支払いまで粘る"| win_overtime_pay
  negotiation_final_stage -->|"妥協して一部の支払いで合意"| weak_union_settlement
  negotiation_final_stage -->|"さらに慰謝料も請求する"| lawyer_negotiation_breakdown
  win_overtime_pay -->|"慎重に他部署に声をかける"| union_expansion_planning
  win_overtime_pay -->|"勢いで全社に呼びかける"| premature_expansion
  win_overtime_pay -->|"3人のままで満足する"| small_union_success
  union_expansion_planning -->|"管理職の動きを警戒し、慎重に足..."| management_resistance
  union_expansion_planning -->|"勢いそのままに一気に全社へ呼び..."| premature_expansion
  management_resistance -->|"労基署と連携して不当労働行為で..."| company_reform_negotiation
  management_resistance -->|"管理職と直接対決する"| union_internal_conflict
  management_resistance -->|"引き下がって3人体制に戻る"| small_union_success
  company_reform_negotiation -->|"段階的な改革案を提示する"| company_wide_union
  company_reform_negotiation -->|"一気に全ての要求を押し通す"| premature_expansion
  company_reform_negotiation -->|"現状維持で妥協する"| small_union_success

  %% スタイルクラスの適用
  class start start
  class parting_and_cry_then_jobhunt,receive_settlement_money,company_wide_union goodEnding
  class work_alone_suffer,thirty_minutes_condition,mental_breakdown,health_breakdown,punch_boss,job_search_burnout,another_black_company,promised_raise,resignation_dragged,left_junior_behind,told_junior_to_endure,lawyer_negotiation_breakdown,incompetent_lawyer,lawyer_refuses_case,lawyer_initial_consultation_bad,client_lawyer_conflict,intimidation_success,quick_low_settlement,unfair_contract_terms,moderate_improvement_ending,transfer_regret,evidence_discovered,union_solo_failure,union_info_leak,union_legal_mistake,union_crushed_early,informal_group_failure,violent_confrontation,union_dissolution,union_split,union_internal_conflict,weak_union_settlement,evidence_backfire,premature_expansion,small_union_success badEnding
```

## 凡例

- 🟦 **青色**: スタートシーン
- 🟢 **緑色**: グッドエンド
- 🔴 **赤色**: バッドエンド
- ⚪ **灰色（点線）**: 到達不可能なシーン
- ◇ **ひし形**: 分岐点（複数の選択肢）
- ▭ **長方形**: 通常シーン
